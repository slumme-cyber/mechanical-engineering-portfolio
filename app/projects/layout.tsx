import ScrollReveal from "@/components/ScrollReveal";

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <ScrollReveal />
    </>
  );
}
