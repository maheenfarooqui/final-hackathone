import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import Spinner from "../../components/ui/Spinner";
import { useAuth } from "../../hooks/useAuth";

// Backend Google login ke baad yahan bhejta hai: /auth/google/success?token=...
export default function GoogleSuccessPage() {
  const [params] = useSearchParams();
  const { completeGoogleLogin } = useAuth();
  const navigate = useNavigate();
  const ran = useRef(false); // StrictMode mein effect do baar na chale

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const token = params.get("token");
    if (!token) {
      navigate("/login?error=google_failed", { replace: true });
      return;
    }

    completeGoogleLogin(token)
      .then((user) => {
        toast.success(`Signed in as ${user.username}`);
        navigate("/dashboard", { replace: true }); // replace: URL se token history mein nahi rehta
      })
      .catch(() => navigate("/login?error=google_failed", { replace: true }));
  }, [params, completeGoogleLogin, navigate]);

  return (
    <div className="grid min-h-screen place-items-center">
      <div className="flex flex-col items-center gap-3">
        <Spinner className="size-8" />
        <p className="text-sm text-muted">Finishing Google sign-in</p>
      </div>
    </div>
  );
}
