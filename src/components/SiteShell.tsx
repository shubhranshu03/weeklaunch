import { Footer } from "./Footer";
import { BrowseShell } from "./home/BrowseShell";
import { Masthead } from "./paper/Masthead";

// The frame every page shares with the home page: sponsor tiles (or strips on
// smaller screens), the top bar, the Browse column on the left and the widgets
// on the right, with the page's own content in the middle, then the footer.
// Landing pages (layout="landing") get only the top bar and a wide page.
export function SiteShell({
  children,
  after,
  sidebars = true,
  layout = "browse",
}: {
  children: React.ReactNode;
  // Full-width content shown between the columns and the footer
  after?: React.ReactNode;
  // Kept for older call sites; every page now has the same columns
  sidebars?: boolean;
  // "landing": no side columns or sponsor tiles, for sales pages
  layout?: "browse" | "landing";
}) {
  void sidebars;
  return (
    <div className="flex flex-1 flex-col">
      {layout === "landing" ? (
        <>
          <Masthead />
          <main className="min-w-0 flex-1">{children}</main>
        </>
      ) : (
        <BrowseShell>{children}</BrowseShell>
      )}
      {after}
      <Footer />
    </div>
  );
}
