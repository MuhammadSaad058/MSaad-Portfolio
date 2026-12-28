import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => (
  <div className="min-h-[80vh] flex items-center px-4 py-24">
    <div className="max-w-xl mx-auto">
      <p className="font-heading text-cyan-300 font-semibold">404</p>
      <h1 className="mt-2 text-4xl sm:text-5xl font-bold font-heading text-white tracking-tight">
        This page does not exist
      </h1>
      <p className="mt-4 text-slate-400 text-lg leading-relaxed">
        The link may be old or mistyped. All apps and case studies are listed on the home page.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>
        <Link
          to="/#projects"
          className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-sm text-slate-100 border border-white/20 hover:border-white/40 transition-colors"
        >
          See all apps
        </Link>
      </div>
    </div>
  </div>
);

export default NotFound;
