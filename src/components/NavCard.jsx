import { MoveUpRight } from "lucide-react";

const NavCard = ({topLabel, links}) => {
  return (
    <div className="nav__card">
        <h4>{topLabel}</h4>

        {links && 
          <ul>
            {links.map((link, index) => {
              const {label, ariaLabel} = link;

              return (
                <li key={index}>
                  <a href="#header" aria-label={ariaLabel}>
                    {/* add top right arrow */}
                    <MoveUpRight aria-hidden={true} />
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
        }
    </div>
  )
}
export default NavCard