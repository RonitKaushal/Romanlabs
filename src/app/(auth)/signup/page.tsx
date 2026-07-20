"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CopyPlus, LockKeyhole, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import authStyles from "../../auth.module.css";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "admin">("user");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    window.setTimeout(() => {
      router.push(role === "admin" ? "/admin" : "/dashboard");
      setLoading(false);
    }, 700);
  };

  return (
    <main className={`lineLayout ${authStyles.page}`}>
      <div className={authStyles.metaBar}>
        <span>01 / PROFILE INIT</span>
        <span>CHANNEL / OPEN</span>
        <span>STATUS / DEMO MODE</span>
      </div>

      <div className={authStyles.grid}>
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className={`catalogSurface border ${authStyles.panel} ${authStyles.panelHero}`}
        >
          <div className={authStyles.heroCopy}>
            <span className="glassBadge">[ CREATE ACCESS ]</span>
            <h1>Build the user profile shell.</h1>
            <p>
              This signup flow stays front-end only, but it prepares the same account paths that a real auth system would use later.
            </p>

            <div className={`${authStyles.featureGrid} ${authStyles.featureGridCompact}`}>
              {[
                { icon: UserRound, title: "Profile", text: "Personal details and public-facing preferences." },
                { icon: LockKeyhole, title: "Security", text: "Password and access settings placeholder." },
                { icon: CopyPlus, title: "Stores", text: "Ready for orders, downloads, and saved items." },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <article key={item.title} className={authStyles.featureCard}>
                    <Icon size={18} />
                    <h2>{item.title}</h2>
                    <p>{item.text}</p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className={authStyles.noteBox}>
            Signups land in the user dashboard by default, but the role selector can route a demo admin profile to the control room.
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className={`${authStyles.panel} ${authStyles.panelForm}`}
        >
          <div className={authStyles.formHeader}>
            <span className="glassBadge">[ INTAKE VESSEL ]</span>
            <h2>Initialize profile</h2>
            <p>Create a demo account and jump straight into the matching dashboard route.</p>
          </div>

          <form onSubmit={handleSubmit} className={authStyles.form}>
            <div className={authStyles.roleGrid}>
              {[
                { key: "user", label: "User" },
                { key: "admin", label: "Admin" },
              ].map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setRole(option.key as "user" | "admin")}
                  className={`${authStyles.roleButton} ${role === option.key ? authStyles.roleButtonActive : ""}`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className={authStyles.field}>
              <label htmlFor="signup-name">Name</label>
              <input
                id="signup-name"
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="J. Doe"
              />
            </div>

            <div className={authStyles.field}>
              <label htmlFor="signup-email">Email</label>
              <input
                id="signup-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="user@romanlabs.com"
              />
            </div>

            <div className={authStyles.field}>
              <label htmlFor="signup-password">Password</label>
              <input
                id="signup-password"
                type="password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
              />
            </div>

            <div className={authStyles.formMeta}>
              <span>Demo auth only</span>
              <span>{role === "admin" ? "Admin route" : "User route"}</span>
            </div>

            <button type="submit" disabled={loading} className={authStyles.submit}>
              {loading ? "Creating profile..." : "Create account"}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <div className={authStyles.formFooter}>
            Already have clearance? <Link href="/login">Access terminal</Link>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
