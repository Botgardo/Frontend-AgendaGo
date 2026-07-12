
export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="grid grid-cols-[92px_1fr] min-h-screen">
      {children}
    </div>
  );
}
