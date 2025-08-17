import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const Practice = () => {

    gsap.registerPlugin(ScrollTrigger);

    useGSAP(() => {
        gsap.to("#blue-box", {
            scrollTrigger: {
                trigger: "#blue-box",
                start: "top center",
                end: "top 100px",
                scrub: true,
                // pin: true,
                markers: true,
            },
            x:400,
            rotation: 360,
            duration: 3,
            ease: "none",
        })
    }, []);

    return (
        <main>
            <h1>Practice with this cube</h1>
            <p className="text-zinc-50 mt-2">
                Check this out {" "}
                <a href="https://www.google.com" target="_blank">Google</a>
            
            </p>

            <div className="flex flex-col gap-80">
                <div id="yellow-box" className="w-20 h-20 bg-yellow-500 rounded-lg" />
                <div id="pink-box" className="w-20 h-20 bg-pink-300 rounded-lg" />
                <div id="blue-box" className="w-20 h-20 bg-blue-500 rounded-lg" />
                <div className="w-full h-screen" />
            </div>
        </main>
    )
}

export default Practice;