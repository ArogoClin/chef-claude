import logo from '../images/chef-claude-icon.png'

export default function Header() {
  return (
    <header className="header">
      <img src={logo} alt="Chef Claude" className="header-logo" />
      <h1 className="header-title">Chef Claude</h1>
    </header>
  )
}