import { ArrowRight } from "lucide-react";
import Button from "../../components/ui/Button";
import HeroPreview from "./HeroPreview";
import { useAuth } from "../../hooks/useAuth";

export default function Hero() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="overflow-hidden bg-gradient-to-b from-mist-200 to-mist-100">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div>
          <h1 className="max-w-xl text-4xl font-extrabold leading-[1.1] tracking-tight text-navy-900 sm:text-5xl">
            Run your shop, orders and customers from one place.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            Add products, take orders and watch your sales grow on a dashboard that stays out of your way.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {isAuthenticated ? (
              <Button to="/dashboard" size="lg">
                Open dashboard
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            ) : (
              <>
                <Button to="/signup" size="lg">
                  Create free account
                </Button>
                <Button to="/login" variant="outline" size="lg">
                  Log in
                </Button>
              </>
            )}
          </div>

          <p className="mt-5 text-sm text-muted">Sign in with email or Google. No card needed.</p>
        </div>

        <HeroPreview />
      </div>
    </section>
  );
}
