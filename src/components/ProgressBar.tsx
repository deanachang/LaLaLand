import { useEffect, useRef } from "react";

function ecgPath(width: number, period: number, base: number, amp: number, startFlat = 0): string {
    const beat = [[0,0],[10,0],[14,-.25],[18,0],[24,0],[27,.3],[32,-1],[37,.65],[41,0],[50,0],[57,-.3],[64,0]];
    const k = period /150;
    let d = `M0 ${base}`;
    let x = startFlat;
    if(startFlat) d+= ` L${startFlat} ${base}`;
    while (x + 64 * k <= width) {
        beat.forEach(([bx, by]) => {d += ` L${(x + bx * k).toFixed(1)} ${(base + by * amp).toFixed(1)}`; });
        x += period;
        d += ` L${Math.min(x, width).toFixed(1)} ${base}`;
    }
    return d + ` L${width} ${base}`;
}

export function EcgProgress() {
    const svgRef = useRef<SVGSVGElement>(null);
    const trackRef = useRef<SVGPathElement>(null);
    const liveRef = useRef<SVGPathElement>(null);

    useEffect(function () {
        const svg = svgRef.current;
        const track = trackRef.current;
        const live = liveRef.current;

        if(svg === null || track === null || live === null) {
            return;
        }

        // draw to screen width
        const drawShape = function () {
            const width = window.innerWidth;
            svg.setAttribute("viewBox", "0 0 " + width + " 24");
            const shape = ecgPath(width, 140, 14, 11, 20);
            track.setAttribute("d", shape);
            live?.setAttribute("d", shape);
        }

        //fill colored line based on how far you scrolled
        const updateLine = function () {
            const scrolled = window.scrollY;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

            let progress = 0;
            if(maxScroll > 0) {
                progress = scrolled /maxScroll; //a number from 0-1
            }

            live.style.strokeDashoffset = String(1-progress);
        }

        //find which section is the middle of screen
        function updateMood() {
            const sections = document.querySelectorAll("[data-mood]");
            const middle = window.innerHeight / 2;
            let mood = "calm";

            for(let i = 0; i < sections.length; i++) {
                const box = sections[i].getBoundingClientRect(); //where the section is
                if(box.top <= middle && box.bottom >= middle) { //check if it crossed middle
                    mood = sections[i].getAttribute("data-mood") || "calm"; 
                }
            }

            document.documentElement.setAttribute("data-mood", mood);
        }

        //if user scrolls or window changes size
        function whenScrolling() {
            updateLine();
            updateMood();
        }
        function whenResizing() {
            drawShape();
            whenScrolling();
        }

        //run everything once at the start
        drawShape();
        whenScrolling();

        window.addEventListener("scroll", whenScrolling);
        window.addEventListener("resize", whenResizing);

        return function() {
            window.removeEventListener("scroll", whenScrolling);
            window.removeEventListener("resize", whenResizing);
        };
    }, []); //[] basically means only run this setup once

    return(
        <svg ref={svgRef} className="ecg-progress" aria-hidden="true">
            <path ref={trackRef} className="ecg-track"  />
            <path ref={liveRef} className="ecg-live" pathLength={1} />
        </svg>
    );
}