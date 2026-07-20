import styles from "../portal.module.css";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`fixed inset-0 z-[100] overflow-y-auto text-[var(--white)] ${styles.portalShell}`}>
      {children}
    </div>
  );
}
