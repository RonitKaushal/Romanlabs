"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Shield, Sparkles, Users } from "lucide-react";
import { motion } from "framer-motion";
import authStyles from "../../auth.module.css";

export default function LoginPage() {
  const router = useRouter();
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
        <span>01 / ACCESS TERMINAL</span>
        <span>CHANNEL / SECURE</span>
        <span>STATUS / DEMO MODE</span>
      </div>

      <div className={authStyles.grid}>
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`${authStyles.panel} ${authStyles.panelHero}`}
        >
          <div className={authStyles.heroCopy}>
            <span className="glassBadge">[ ROMAN LABS ACCESS ]</span>
            <h1>Sign in to the lab control surfaces.</h1>
            <p>
              Use the same visual language as the catalog, with separate routing for the user account area and the admin dashboard.
            </p>

            <div className={`${authStyles.featureGrid} ${authStyles.featureGridCompact}`}>
              {[
                { icon: Users, title: "User dashboard", text: "Orders, profile, and account controls." },
                { icon: Shield, title: "Admin dashboard", text: "Products, blogs, queries, and site settings." },
                { icon: Sparkles, title: "Front-end only", text: "No backend dependency for this prototype." },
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

          <div className={`${authStyles.footerTags} ${authStyles.footerTagsCompact}`}>
            <div className={authStyles.footerTag}>Products</div>
            <div className={authStyles.footerTag}>Blogs</div>
            <div className={authStyles.footerTag}>Queries</div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className={`catalogSurface border ${authStyles.panel} ${authStyles.panelForm}`}
        >
          <div className={authStyles.formHeader}>
            <span className="glassBadge">[ AUTH VESSEL ]</span>
            <h2>Access terminal</h2>
            <p>Choose the account type and jump directly into the matching dashboard.</p>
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
              <label htmlFor="login-email">Email</label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="user@romanlabs.com"
              />
            </div>

            <div className={authStyles.field}>
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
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
              {loading ? "Authenticating..." : "Enter dashboard"}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <div className={authStyles.formFooter}>
            No active clearance? <Link href="/signup">Request access</Link>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
