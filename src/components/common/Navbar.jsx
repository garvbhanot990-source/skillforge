import { Link, useNavigate } from "@tanstack/react-router";
import navigationItems from "../../constants/navigation";
import { useUser } from "../../hooks/useUser";
import usebookmarkstore from "../../store/useBookmarkStore";

function Navbar() {
  const {user,logout}=useUser();
  const navigate=useNavigate();
  
  const bookmarkcount=usebookmarkstore(
    state => state.bookmarks.length
  )
  function handlelogout(){
    logout();
    navigate({
      to:"/login"
    })
  }
  return (
    <>
      <nav className="navigation-bar">
        <Link to="/" className="heading-map">
          SkillForge
        </Link>
        <div className="Navigation-map">
          {navigationItems.map((items) => {
            const Icon = items.icon;
            return (
              <Link
                key={items.id}
                to={items.path}
                activeProps={{ className: "active" }}
              >
                <Icon size={20} />
                {items.label}

                {items.path==="/bookmarks" && (
                  <span className="navbar-bookmark-count">
                    {bookmarkcount}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
        {user && (
          <button type="button" className="logout-button" onClick={handlelogout}>
            Logout
          </button>
        )}
      </nav>
    </>
  );
}

export default Navbar;
