import { Masthead } from "./paper/Masthead";

// The frame of reading pages (blog, alternatives): the top bar and a centered
// page, without the Browse column, the widgets or the sponsor tiles.
export function ReadingShell({
  children,
  width = "max-w-6xl",
}: {
  children: React.ReactNode;
  width?: string;
}) {
  return (
    <>
      <Masthead />
      <div className={`mx-auto w-full ${width} px-4 pb-12 pt-6 sm:px-6 lg:pt-10`}>
        {children}
      </div>
    </>
  );
}
