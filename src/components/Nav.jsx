import { useState, useRef } from "react"
import { DownloadIcon, Menu } from "lucide-react";
import { X } from "lucide-react";
import NavCard from "./NavCard";

// gsap setup
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// put logo in nav
// use logo fonts

const Nav = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const containerRef = useRef();
    const tl = useRef()

    // TODO make the page overflow hidden on menu expanded

    useGSAP(() => {
        tl.current = gsap.timeline({paused: true})
        tl.current.to('.nav__bottom', {
            gridTemplateRows: "1fr",
            ease: "power2.in",
            duration: 0.4
        });
        tl.current.from('.nav__card', {
            opacity: 0,
            y: 100,
            stagger: 0.08,
            duration: 0.6,
            ease: "power2.in"
        }, "-=0.2")
    }, {scope: containerRef})

    useGSAP(() => {
        isExpanded ? tl.current.play() : tl.current.reverse()
    }, {dependencies: [isExpanded]})

    const cardItems = [
        {
            topLabel: "Contact",
            // TODO: add href to the links
            links: [
                {
                    label: "Github",
                    ariaLabel: "My Github account"
                },
                {
                    label: "X",
                    ariaLabel: "My X account"
                },
                {
                    label: "Email",
                    ariaLabel: "My Email address"
                }
            ]
        },
        {
            topLabel: "Projects",
            links: [
                {
                    label: "Frontend Mentor",
                    ariaLabel: "Frontend Mentor Challenges"
                },
                {
                    label: "Personal Case",
                    ariaLabel: "Personal Case"
                }
            ]
        },
        {
            topLabel: "About",
            links: [
                {
                    label: "Skills",
                    ariaLabel: "Skills"
                },
                {
                    label: "Tools",
                    ariaLabel: "Tools"
                }
            ]
        }
    ]

    const handleClick = () => {
        setIsExpanded(!isExpanded)
    }

    return (
        <nav className="nav" ref={containerRef}>
            <div className="nav__top">
                <button className="toggle-btn" onClick={handleClick}>
                    {
                        isExpanded ?
                            <X aria-hidden={false} />
                            :
                            <Menu aria-hidden={false} />
                    }
                    <span className="sr-only">Expand bottom nav</span>
                </button>

                <button className="cta-btn">
                    <span>CV</span>
                    <DownloadIcon aria-hidden />
                </button>
            </div>

            <div className={`nav__bottom ${isExpanded ? 'expanded' : ''}`}>
                <div>
                    <div className="card-container">
                        {
                            cardItems.map((card, index) => {
                                console.log(card)
                                return <NavCard key={index} {...card} />
                            })
                        }
                    </div>
                </div>
            </div>
        </nav>
    )
}
export default Nav