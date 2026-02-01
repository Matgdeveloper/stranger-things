gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

ScrollSmoother.create({
  smooth: 1,
  effects: true, // usado para aplicar efeitos de data-speed e entre outros
});

const animePage = () => {
  //hero
  gsap.from(".hero", {
    opacity: 0,
    duration: 1,
  });

  gsap.from("picture:nth-child(2)", {
    y: 60,
    duration: 1,
  });

  gsap.from("picture:nth-child(1)", {
    y: -60,
    duration: 1,
  });

  //cards

  gsap.from(".card", {
    opacity: 0,
    stagger: 0.3, //um depois do outro
    y: 30,
    filter: "blur(10px)",
    scrollTrigger: {
      trigger: ".cards",
      start: "0% 80%",
      end: "100%% 70%",
      scrub: true,
    },
  });

  gsap.from(".secaoObrigado ul li", {
    opacity: 0,
    x: 40, //um depois do outro
    stagger: 0.1,
    filter: "blur(10px)",
    scrollTrigger: {
      trigger: ".secaoObrigado ul",
      start: "0% 85%",
      end: "100%% 45%",
      scrub: true,
    },
  });

  gsap.from("footer", {
    y: -400,
    immediateRender: false,

    scrollTrigger: {
      trigger: "footer",
      scrub: true,
      invalidateOnRefresh: true,
      end: "100% 100%",
    },
  });

  //letras

  const groupTextSplit = document.querySelectorAll(".textoSplit");

  groupTextSplit.forEach((element) => {
    const split = SplitText.create(element, {
      type: "lines , words, chars",
      mask: "lines",
    });

    gsap.from(split.chars, {
      y: 40,
      opacity: 0,
      duration: 0.2,
      stagger: 0.03,
      scrollTrigger: {
        trigger: element,
      },
    });
  });
};

const tl = gsap.timeline({
  onComplete() {
    //preloader

    gsap.to("#preloader", {
      opacity: 0,
      display: "none",
    });
    animePage();
  },
});

//preloader

tl.to("#preloader path", {
  duration: 1,
  strokeDashoffset: 0,
});

tl.to("#preloader path", {
  duration: 0.5,
  strokeDashoffset: 0,
  fill: "rgb(168, 19, 19)",
});
