// A quiet page transition: every route arrives on the same short, soft rise.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
