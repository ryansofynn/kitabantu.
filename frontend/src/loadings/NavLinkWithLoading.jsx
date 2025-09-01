import { useLoading } from "./LoadingContext";

const NavLinkWithLoading = ({ to, children, className }) => {
  const { setLoading } = useLoading();

  const handleClick = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      window.location.href = to;
    }, 600);
  };

  return (
    <a href={to} onClick={handleClick} className={className}>
      {children}
    </a>
  );
};

export default NavLinkWithLoading;
