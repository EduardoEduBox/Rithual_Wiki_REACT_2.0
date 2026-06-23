import { EyeIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import Typewriter from "typewriter-effect";

function isImageCritical(img: HTMLImageElement) {
  if (img.loading !== "lazy") {
    return true;
  }

  const rect = img.getBoundingClientRect();
  const viewportHeight =
    window.innerHeight || document.documentElement.clientHeight;
  const viewportWidth =
    window.innerWidth || document.documentElement.clientWidth;

  const verticallyVisible = rect.top < viewportHeight && rect.bottom > 0;
  const horizontallyVisible = rect.left < viewportWidth && rect.right > 0;

  return verticallyVisible && horizontallyVisible;
}

function countLoaded(images: HTMLImageElement[]) {
  return images.reduce((acc, img) => {
    if (img.complete && img.naturalWidth > 0) {
      return acc + 1;
    }
    return acc;
  }, 0);
}

export default function Loading() {
  const { t, i18n } = useTranslation();

  const [resourcesReady, setResourcesReady] = useState(false);
  const [percentage, setPercentage] = useState(0);
  const [minimumPhaseDone, setMinimumPhaseDone] = useState(false);
  const [waitingForResources, setWaitingForResources] = useState(false);
  const [transitionStart, setTransitionStart] = useState(false);
  const [isContainerFading, setIsContainerFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const trackedImages = new Set<HTMLImageElement>();
    const imageListeners = new Map<HTMLImageElement, () => void>();

    let domReady = document.readyState !== "loading";
    let windowLoaded = document.readyState === "complete";
    let totalImages = 0;
    let loadedImages = 0;

    const refreshReadyState = () => {
      const imagesReady = loadedImages >= totalImages;
      setResourcesReady(domReady && windowLoaded && imagesReady);
    };

    const addImage = (img: HTMLImageElement) => {
      if (trackedImages.has(img) || !isImageCritical(img)) {
        return;
      }

      trackedImages.add(img);
      totalImages += 1;

      if (img.complete && img.naturalWidth > 0) {
        loadedImages += 1;
        refreshReadyState();
        return;
      }

      const onDone = () => {
        if (imageListeners.has(img)) {
          loadedImages += 1;
          refreshReadyState();
        }

        img.removeEventListener("load", onDone);
        img.removeEventListener("error", onDone);
        imageListeners.delete(img);
      };

      imageListeners.set(img, onDone);
      img.addEventListener("load", onDone, { once: true });
      img.addEventListener("error", onDone, { once: true });
      refreshReadyState();
    };

    const initialImages = Array.from(document.images);
    const initialCritical = initialImages.filter((img) => isImageCritical(img));
    totalImages = initialCritical.length;
    loadedImages = countLoaded(initialCritical);
    initialCritical.forEach((img) => trackedImages.add(img));

    initialCritical.forEach((img) => {
      if (!img.complete || img.naturalWidth === 0) {
        const onDone = () => {
          if (imageListeners.has(img)) {
            loadedImages += 1;
            refreshReadyState();
          }

          img.removeEventListener("load", onDone);
          img.removeEventListener("error", onDone);
          imageListeners.delete(img);
        };

        imageListeners.set(img, onDone);
        img.addEventListener("load", onDone, { once: true });
        img.addEventListener("error", onDone, { once: true });
      }
    });

    const onDomReady = () => {
      domReady = true;
      refreshReadyState();
    };

    const onWindowLoad = () => {
      windowLoaded = true;
      refreshReadyState();
    };

    document.addEventListener("DOMContentLoaded", onDomReady);
    window.addEventListener("load", onWindowLoad);

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) {
            return;
          }

          if (node.tagName === "IMG") {
            addImage(node as HTMLImageElement);
          }

          node.querySelectorAll("img").forEach((img) => addImage(img));
        });
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });
    refreshReadyState();

    return () => {
      document.removeEventListener("DOMContentLoaded", onDomReady);
      window.removeEventListener("load", onWindowLoad);
      observer.disconnect();

      imageListeners.forEach((handler, img) => {
        img.removeEventListener("load", handler);
        img.removeEventListener("error", handler);
      });
      imageListeners.clear();
    };
  }, []);

  useEffect(() => {
    let currentPercentage = 0;

    const interval = window.setInterval(() => {
      currentPercentage += 1;
      setPercentage(currentPercentage);

      if (currentPercentage >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => setMinimumPhaseDone(true), 1000);
      }
    }, 45);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!minimumPhaseDone || transitionStart) {
      return;
    }

    if (resourcesReady) {
      setWaitingForResources(false);
      setTransitionStart(true);
      return;
    }

    setWaitingForResources(true);
  }, [minimumPhaseDone, resourcesReady, transitionStart]);

  useEffect(() => {
    if (!transitionStart) {
      return;
    }

    setIsContainerFading(false);

    const startFadeTimer = window.setTimeout(() => {
      setIsContainerFading(true);
      if (containerRef.current) {
        containerRef.current.style.opacity = "0";
      }
    }, 2500);

    const hideTimer = window.setTimeout(() => {
      setHidden(true);
    }, 4000);

    return () => {
      window.clearTimeout(startFadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [transitionStart]);

  if (!i18n.resolvedLanguage && !i18n.language) {
    return null;
  }

  if (hidden) {
    return null;
  }

  const letterVariants = {
    hidden: { opacity: 0, y: -40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        type: "spring" as const,
        bounce: 0.5,
      },
    },
  };

  const splitText = (text: string, keyPrefix: string) => {
    return text.split("").map((letter, index) => {
      if (letter === " ") {
        return (
          <span
            key={`${keyPrefix}-s-${index}`}
            style={{ display: "inline-block", width: "0.5em" }}
          >
            &nbsp;
          </span>
        );
      }

      return (
        <motion.span
          key={`${keyPrefix}-${index}`}
          className="letter inline-block"
          variants={letterVariants}
        >
          {letter}
        </motion.span>
      );
    });
  };

  const runTypewriterSequence = (typewriter: any, loopMode: boolean) => {
    const base = typewriter
      .typeString(t("loadingText"))
      .pauseFor(300)
      .deleteAll()
      .typeString(t("renderingText"))
      .pauseFor(300)
      .deleteAll()
      .typeString(t("readyText"));

    if (loopMode) {
      base.pauseFor(300).deleteAll();
    }

    base.start();
  };

  return (
    <div
      className={`fixed h-screen w-screen z-9999 transition-opacity duration-1500 ${isContainerFading ? "opacity-0" : "opacity-100"}`}
      ref={containerRef}
    >
      <div
        className={`flex h-full w-full items-center justify-center bg-gray-950 transition-opacity duration-1000 ${transitionStart ? "opacity-0" : "opacity-100"}`}
      >
        {!transitionStart && (
          <div className="flex flex-col items-center justify-center text-white">
            <EyeIcon size={96} className="animate-spin" />
            <div className="mt-8 text-2xl font-semibold">
              <Typewriter
                key={waitingForResources ? "loading-loop" : "loading-once"}
                options={{
                  autoStart: true,
                  loop: waitingForResources,
                  cursor: "",
                  delay: 20,
                  deleteSpeed: 0,
                }}
                onInit={(typewriter) => {
                  runTypewriterSequence(typewriter, waitingForResources);
                }}
              />
            </div>
            <h1 className="mt-5 text-3xl opacity-50">{percentage}%</h1>
          </div>
        )}
      </div>

      {transitionStart && (
        <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center backdrop-blur-sm">
          <motion.h1
            className="px-5 text-center text-4xl font-semibold lg:text-5xl"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.05,
                },
              },
            }}
          >
            {splitText(t("loadingWelcomeText"), "welcome")}
            <br />
            <span className="text-pink-200">
              {splitText("(૨¡Ƭષαℓ ", "brand")}
            </span>
            {splitText("Wiki!", "wiki")}
          </motion.h1>
        </div>
      )}
    </div>
  );
}
