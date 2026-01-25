"use client";
import Image from "next/image";
import React from "react";
import leftLeaf from "../../public/images/slider-left-leaf.png";
import rightLeaf from "../../public/images/slider-right-leaf.png";
import rightArrow from "../../public/images/right-arrow.png";
import leftArrow from "../../public/images/left-arrow.png";
import { sliderLists } from "../_data/data";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Menu = () => {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [direction, setDirection] = React.useState(1); // 1 for next (right to left), -1 for previous (left to right)
  const containerRef = React.useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      "#title",
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: "expo.out" },
    );
    gsap.fromTo(
      ".cocktail img",
      {
        opacity: 0,
        xPercent: direction === 1 ? -100 : 100, // Start from left if going next, from right if going previous
      },
      {
        opacity: 1,
        xPercent: 0,
        duration: 1,
        ease: "power1.inOut",
      },
    );
    gsap.fromTo(
      ".details h2",
      {
        yPercent: 100,
        opacity: 0,
      },
      {
        opacity: 1,
        yPercent: 0,
        duration: 1,
        ease: "power1.inOut",
      },
    );
    gsap.fromTo(
      ".details p",
      {
        yPercent: 100,
        opacity: 0,
      },
      {
        opacity: 1,
        yPercent: 0,
        duration: 1,
        ease: "power1.inOut",
      },
    );
    const parallaxTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#menu",
        start: "top 30%",
        end: "bottom 80%",
        scrub: true,
      },
    });
    parallaxTimeline
      .from("#m-left-leaf", {
        x: -100,
        y: 200,
      })
      .from("#m-right-leaf", {
        x: 10,
        y: -100,
      });
  }, [currentIndex, direction]);
  const totalCocktails = sliderLists.length;
  const goToSlide = (index: number, navDirection?: number) => {
    const newIndex = (index + totalCocktails) % totalCocktails;
    if (navDirection !== undefined) {
      setDirection(navDirection);
    }
    setCurrentIndex(newIndex);
  };

  const getCocktailAt = (indexOffset: number) => {
    return sliderLists[
      (indexOffset + totalCocktails + currentIndex) % totalCocktails
    ];
  };
  const prevCocktail = getCocktailAt(-1);
  const nextCocktail = getCocktailAt(1);
  const currentCocktail = getCocktailAt(0);
  return (
    <section id="menu" aria-labelledby="menu-heading">
      <Image src={leftLeaf} alt="Left Leaf" id="m-left-leaf" className="" />
      <Image src={rightLeaf} alt="Right Leaf" id="m-right-leaf" />

      <h2 id="" className="sr-only">
        Cocktail Menu
      </h2>
      <nav className="cocktail-tabs" aria-label="Cocktail Navigation">
        {sliderLists.map((cocktail, i) => {
          const isActive = i === currentIndex;
          return (
            <button
              key={cocktail.id}
              onClick={() => {
                const navDir = i > currentIndex ? 1 : -1;
                goToSlide(i, navDir);
              }}
              className={` ${isActive ? "text-white border-white" : "text-white/50 border-white/50"}`}
            >
              {cocktail.name}
            </button>
          );
        })}
      </nav>
      <div className="content">
        <div className="arrows">
          <button
            onClick={() => goToSlide(currentIndex - 1, -1)}
            aria-label="Previous Cocktail"
            className="text-left"
          >
            <span>{prevCocktail.name}</span>
            <Image
              src={rightArrow}
              alt="Previous Cocktail"
              aria-hidden="true"
            />
          </button>
          <button
            onClick={() => goToSlide(currentIndex + 1, 1)}
            aria-label="Next Cocktail"
            className="text-left"
          >
            <span>{nextCocktail.name}</span>
            <Image src={leftArrow} alt="Next Cocktail" aria-hidden="true" />
          </button>
        </div>
        <div className="cocktail">
          <Image src={currentCocktail.image} alt={currentCocktail.name} />
        </div>
        <div className="recipe">
          <div ref={containerRef} className="info">
            <p>Recipe for:</p>
            <p className="" id="title">
              {currentCocktail.name}
            </p>
          </div>
          <div className="details">
            <h2>{currentCocktail.title}</h2>
            <p>{currentCocktail.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
