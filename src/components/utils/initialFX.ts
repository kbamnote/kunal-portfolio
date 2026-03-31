import SplitType from "split-type";
import gsap from "gsap";

export function initialFX() {
  document.body.style.overflowY = "auto";
  document.getElementsByTagName("main")[0]?.classList.add("main-active");
  gsap.to("body", {
    backgroundColor: "#0a0e17",
    duration: 0.5,
    delay: 1,
  });

  let landingTextChars: HTMLElement[] = [];
  [".landing-info h3", ".landing-intro h2", ".landing-intro h1"].forEach((selector) => {
    const el = document.querySelector(selector) as HTMLElement | null;
    if (el) {
      const split = new SplitType(el, { types: "chars,lines", lineClass: "split-line" });
      if (split.chars) landingTextChars.push(...split.chars);
    }
  });

  gsap.fromTo(
    landingTextChars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  let TextProps: { types: "chars" | "lines" | "words" | "chars,lines" | "chars,words" | "lines,words" | "chars,words,lines", lineClass: string } = { types: "chars,lines", lineClass: "split-h2" };

  const landingText2Node = document.querySelector(".landing-h2-info") as HTMLElement;
  let landingText2Chars: HTMLElement[] = [];
  if (landingText2Node) {
    const split2 = new SplitType(landingText2Node, TextProps);
    if (split2.chars) landingText2Chars = split2.chars;
  }
  
  gsap.fromTo(
    landingText2Chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  gsap.fromTo(
    ".landing-info-h2",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      y: 0,
      delay: 0.8,
    }
  );
  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  const node3 = document.querySelector(".landing-h2-info-1") as HTMLElement;
  const node4 = document.querySelector(".landing-h2-1") as HTMLElement;
  const node5 = document.querySelector(".landing-h2-2") as HTMLElement;

  let Text3Chars: HTMLElement[] = [];
  let Text4Chars: HTMLElement[] = [];
  let Text5Chars: HTMLElement[] = [];

  if (node3) Text3Chars = new SplitType(node3, TextProps).chars || [];
  if (node4) Text4Chars = new SplitType(node4, TextProps).chars || [];
  if (node5) Text5Chars = new SplitType(node5, TextProps).chars || [];

  if (landingText2Chars.length && Text3Chars.length) {
    LoopText(landingText2Chars, Text3Chars);
  }
  if (Text4Chars.length && Text5Chars.length) {
    LoopText(Text4Chars, Text5Chars);
  }
}

function LoopText(Text1: HTMLElement[], Text2: HTMLElement[]) {
  var tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
  const delay = 4;
  const delay2 = delay * 2 + 1;

  tl.fromTo(
    Text2,
    { opacity: 0, y: 80 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power3.inOut",
      y: 0,
      stagger: 0.1,
      delay: delay,
    },
    0
  )
    .fromTo(
      Text1,
      { y: 80 },
      {
        duration: 1.2,
        ease: "power3.inOut",
        y: 0,
        stagger: 0.1,
        delay: delay2,
      },
      1
    )
    .fromTo(
      Text1,
      { y: 0 },
      {
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay: delay,
      },
      0
    )
    .to(
      Text2,
      {
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay: delay2,
      },
      1
    );
}
