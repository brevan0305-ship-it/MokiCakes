export default function Intro({ title, children }: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto space-y-stack text-center">
      <h1 className="display">{title}</h1>
      <p className="lead mx-auto">{children}</p>
    </div>
  );
}
