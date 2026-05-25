gsap.registerPlugin(CustomEase);

gsap.config({
  force3D: true,
});

CustomEase.create("hop", "0.9, 0, 0.1, 1");
CustomEase.create("glide", "0.65, 0, 0.35, 1");

window.addEventListener("load", () => {
  const vw = window.innerWidth;

  const introImages = gsap.utils.toArray(".intro-img");
  const introImgScale = 0.2;
  const introImgGap = 40;
  const introImgRotations = [-15, 5, -7.5, 10, -2.5];

  const introImgScaleWidth = vw * introImgScale;
  const introImgRowWidth = introImgScaleWidth * 5 + introImgGap * 4;
  const introImgCenteredX = (vw - introImgRowWidth) / 2;
  const introImgOffScreenX = introImgCenteredX - vw * 1.3;

  const totalOffset = introImgScaleWidth + introImgGap;

  const leftImgs = [introImages[0], introImages[1]];
  const rightImgs = [introImages[3], introImages[4]];

  introImages.forEach((img, i) => {
    const centeredX =
      introImgCenteredX + i * totalOffset + introImgScaleWidth / 2 - vw / 2;

    const offscreenX =
      introImgOffScreenX + i * totalOffset + introImgScaleWidth / 2 - vw / 2;

    gsap.set(img, {
      scale: introImgScale,
      x: offscreenX,
      rotation: introImgRotations[i],
      borderRadius: "2.5rem",
    });

    img.dataset.centeredX = centeredX;
  });

  // SplitText.create("nav a, .hero-header h1, .hero-social p, .hero-social a", {
  //   type: "lines",
  //   linesClass: "line",
  //   mask: "lines",
  //   autoSplit: true,
  // });

  // gsap.set(".line", { y: "125%" });

  const tl = gsap.timeline({ delay: 1 });

  tl.to(".preloader", {
    scaleX: 1,
    duration: 1.5,
    ease: "glide",
    onComplete: () => {
      gsap.set(".preloader", { transformOrigin: "right" });
    },
  });

  tl.to(".preloader", {
    scaleX: 0,
    duration: 1.5,
    ease: "hop",
  });

  tl.to(
    ".preloader-overlay",
    {
      yPercent: -100,
      duration: 1.25,
      ease: "hop",
    },
    "<0.8",
  );

  introImages.forEach((img) => {
    tl.to(
      img,
      {
        x: parseFloat(img.dataset.centeredX),
        duration: 1.5,
        ease: "glide",
      },
      "<0.25",
    );
  });

  tl.to(
    leftImgs,
    {
      x: "-100vw",
      scale: 0.8,
      autoAlpha: 0.5,
      duration: 1.5,
      ease: "glide",
    },
    "spread",
  );

  tl.to(
    rightImgs,
    {
      x: "100vw",
      scale: 0.8,
      autoAlpha: 0.5,
      duration: 1.5,
      ease: "glide",
    },
    "spread",
  );

  tl.to(
    ".hero-img",
    {
      scale: 1,
      x: 0,
      rotation: 0,
      borderRadius: 0,
      duration: 1.5,
      ease: "glide",
    },
    "<",
  );

  tl.to(
    ".hero-social .line",
    {
      y: "0%",
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
    },
    "<0.25",
  );
});

tl.eventCallback("onComplete", () => {
  gsap.set(".intro-img", {
    clearProps: "willChange",
  });
});
