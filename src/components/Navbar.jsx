import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
      <NavLink to="/">
        <img 
          alt="MongoDB logo" 
          className="logo" 
          src="https://d3cy9zhslanhfa.cloudfront.net/media/3800C044-6298-4575-A05D5C6B7623EE37/4B45D0EC-3482-4759-82DA37D8EA07D229/webimage-8A27671A-8A53-45DC-89D7BF8537F15A0D.png"
        />
      </NavLink>
      <NavLink className="create-btn" to="/create">
        Create Employee
      </NavLink>
    </div>
  );
}