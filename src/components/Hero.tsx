import { useEffect, useRef } from "react";
import "./Hero.css";

const QUESTION = "What if we could make life after transplantation a little easier?";
const WORDS = QUESTION.split(" "); //cuts sentence into words
const LETTERS = "RESTART".split(""); //cuts word into letters

function between(value: number, start: number, end: number) {
    let result = (value - start) / (end - start);
    if (result < 0) { result = 0; }
    if (result > 1) { result = 1; }
    return result;
}

export function Hero() {
    const heroRef = useRef<HTMLElement>(null);
    const nameRef = useRef<HTMLDivElement>(null); 

    useEffect(function () {
        const hero = heroRef.current;
        const name = nameRef.current;
        if(hero === null || name === null) {return; }

        const words = hero.querySelectorAll(".q-word");

        const whenScrolling = function() {
            const box = hero.getBoundingClientRect();
            const pinnedLength = box.height - window.innerHeight;
            const progress = between(-box.top, 0, pinnedLength);

            const fade = between(progress, 0.1, 0.38); //progress from 0->1
            name.style.opacity = String(1 - fade); // visible --> invisible
            name.style.transform = "translateY(" + (-fade * 60) + "px)";

            for(let i = 0; i < words.length; i++) {
                const wordStart = 0.36 + i * (0.42 /words.length);
                if(progress > wordStart) {
                    words[i].classList.add("in");
                } else {
                    words[i].classList.remove("in");
                }
            }
        };

        whenScrolling();
        window.addEventListener("scroll", whenScrolling);
        window.addEventListener("resize", whenScrolling);

        return function () {
            window.removeEventListener("scroll", whenScrolling);
            window.removeEventListener("resize", whenScrolling);
        };
    }, []);

    return(
        <section className="home-hero" ref={heroRef} data-mood="hope">
            { /* screen that sticks */ }
            <div className="home-hero-screen">
            {/* 1. we are RESTART */}
            <div className="home-hero-name" ref={nameRef}>
                <p className="we-are">We are</p>
                <h1 className="wordmark" aria-label="RESTART">
                    {LETTERS.map(function (letter, i) {
                        return (
                            <span key={i} aria-hidden="true" style={{ animationDelay: (1.05 + i * 0.065) + "s" }}>
                                {letter}
                            </span>
                        );
                    })}
                </h1>
                <p className="team-line">iGEM TU Eindhoven 2026</p>
            </div>

            <div className="home-hero-question">
                <p className="question">
                    {WORDS.map(function (word, i) {
                        return <span key={i} className="q-word">{word}</span>;
                    })}
                </p>
            </div>

            </div>
        </section>
    );
}