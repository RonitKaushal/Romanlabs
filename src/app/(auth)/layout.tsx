import LeftThemeCable from "@/components/LeftThemeCable";
import styles from "../portal.module.css";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`fixed inset-0 z-[100] overflow-y-auto text-[var(--white)] ${styles.portalShell} ${styles.authShell}`}>
      <LeftThemeCable />
      {children}
    </div>
  );
}
