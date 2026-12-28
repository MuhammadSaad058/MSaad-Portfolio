import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => (
  <div className="min-h-[80vh] flex items-center px-4 py-24">
    <div className="max-w-xl mx-auto">
      <p className="font-heading text-brand font-semibold">404</p>
      <h1 className="mt-2 text-4xl sm:text-5xl font-bold font-heading text-ink tracking-tight">
        This page does not exist
      </h1>
      <p className="mt-4 text-soft text-lg leading-relaxed">
        The link may be old or mistyped. All apps and case studies are listed on the home page.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold text-sm text-white bg-brand hover:bg-brand-dark transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>
        <Link
          to="/#projects"
          className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-sm text-ink border border-line-strong hover:border-line-strong transition-colors"
        >
          See all apps
        </Link>
      </div>
    </div>
  </div>
);

export default NotFound;
