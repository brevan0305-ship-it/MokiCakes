export default function Intro({ title, children }: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <h1 className="font-serif text-5xl tracking-tight sm:text-7xl">{title}</h1>
      <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed">{children}</p>
    </>
  );
}
