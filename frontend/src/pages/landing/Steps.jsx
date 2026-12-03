const steps = [
  { title: "Create an account", text: "Sign up as a user to shop, or as an admin to run the store." },
  { title: "Add or browse products", text: "Admins list products with photos. Users add them to the cart." },
  { title: "Place and track orders", text: "Check out, then follow every order on your dashboard." },
];

export default function Steps() {
  return (
    <section id="how-it-works" className="bg-mist-100 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">How it works</h2>

        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="grid size-12 place-items-center rounded-full bg-navy-800 text-lg font-extrabold text-white ring-8 ring-mist-100">
                {i + 1}
              </span>
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="absolute left-14 top-6 hidden h-0.5 w-[calc(100%-3.5rem)] bg-navy-800/20 md:block" />
              )}
              <h3 className="mt-5 text-xl font-bold text-navy-900">{s.title}</h3>
              <p className="mt-2 max-w-xs leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
