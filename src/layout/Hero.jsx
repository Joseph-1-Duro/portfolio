import Squares from "../bits/Squares"
import Nav from "../components/Nav"

const Hero = () => {
    return (
        <header className="header" id="header">
            {/* React-Bit Squares Bg */}
            <Squares
                speed={0.15}
                squareSize={36}
                direction='diagonal'
                borderColor='#f6f2f2ff'
                hoverFillColor='#0f0d0dff'
            />

            <Nav />

            <section className="intro">
                <div className="content-wrapper">
                    <h3 className="alias">Hi, I'm Duro.</h3>
                    <h2 className="title">Frontend Web Developer</h2>
                </div>
            </section>
        </header>
    )
}
export default Hero