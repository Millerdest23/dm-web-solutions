import type { Project } from "~/lib/site";

/**
 * A lightweight, pure-CSS "browser window" concept mock used for the sample
 * portfolio pieces. No image assets needed — it reads clean and previews each
 * project's visual direction at a glance.
 */
export function ProjectMockup({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  const textCls = project.mockDark ? "text-white" : "text-navy-950";
  const lineCls = project.mockDark ? "bg-white/50" : "bg-navy-950/30";
  const headCls = project.mockDark ? "bg-white/80" : "bg-navy-950/70";

  return (
    <div
      className={`overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg shadow-navy-950/5 transition-transform duration-300 ${className}`}
      aria-hidden="true"
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-2 h-4 flex-1 rounded-full bg-white px-2 text-[8px] font-medium text-slate-400 ring-1 ring-slate-200">
          {project.name.toLowerCase().replace(/[^a-z0-9]+/g, "")}.com
        </span>
      </div>

      {/* Page */}
      <div className={`bg-gradient-to-br ${project.mockBg} ${textCls}`}>
        {/* mini nav */}
        <div className="flex items-center justify-between px-4 pt-4">
          <div className="flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${project.mockAccent}`} />
            <span className="h-1.5 w-10 rounded-full bg-white/80" />
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-6 rounded-full bg-white/50" />
            <span className="h-1.5 w-6 rounded-full bg-white/50" />
            <span className={`h-3 w-8 rounded-full ${project.mockAccent}`} />
          </div>
        </div>

        {/* hero */}
        <div className="px-4 pt-7 pb-5">
          <span className={`inline-block h-2 w-14 rounded-full ${project.mockAccent}`} />
          <div className="mt-3 space-y-1.5">
            <span className={`block h-3 w-4/5 rounded-full ${headCls}`} />
            <span className={`block h-3 w-3/5 rounded-full ${headCls}`} />
          </div>
          <div className="mt-3 space-y-1">
            <span className={`block h-1.5 w-4/6 rounded-full ${lineCls}`} />
            <span className={`block h-1.5 w-3/6 rounded-full ${lineCls}`} />
          </div>
          <span className={`mt-4 inline-block h-4 w-20 rounded-full ${project.mockAccent}`} />
        </div>

        {/* cards */}
        <div className="flex gap-2 px-4 pb-5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-12 flex-1 rounded-md ${
                project.mockDark ? "bg-white/15" : "bg-navy-950/10"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
