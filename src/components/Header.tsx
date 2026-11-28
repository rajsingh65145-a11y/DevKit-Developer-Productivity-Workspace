interface HeaderProps {
  title: string;
  subtitle?: string;
}

const Header = ({ title, subtitle }: HeaderProps) => {
  return (
    <>
    <div>
      <h1>{title}</h1>

      {subtitle && <p>{subtitle}</p>} 
    </div>




</>
  );
    /*Agar subtitle ki value hai, toh paragraph display hoga.
Agar subtitle undefined hai, toh paragraph display nahi hoga. 
// error se bachane aur optional chaining use karna padega
 */
};

export default Header;