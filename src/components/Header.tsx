import "./Header.css";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

const Header = ({ title, subtitle }: HeaderProps) => {
  return (
    <header className="hero-header">
      <div className="hero-pill">
        <span className="hero-dot" aria-hidden="true" />
        All-in-One Developer Workspace
      </div>
      <h1 className="hero-title">{title}</h1>
      {subtitle && <p className="hero-subtitle">{subtitle}</p>}
    </header>
  );
};

export default Header;