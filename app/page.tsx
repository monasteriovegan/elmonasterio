"use client";

import { useState } from "react";

type Tab = "temple" | "chef" | "community" | "market" | "evolve" | "profile";

export default function Home() {
  const [tab, setTab] = useState<Tab>("temple");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  async function askChef() {
    if (!input) return;

    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("/api/chef", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();
      setResponse(data.result || "🌿 El oráculo respondió en silencio...");
    } catch {
      setResponse(
        "🌿 DEMO MODE:\n\nBrownie vegano proteico:\n- cacao puro\n- avena\n- mantequilla de maní\n- proteína vegetal\n\n✨ Mezcla, hornea y disfruta energía Monasterio."
      );
    }

    setLoading(false);
  }

  return (
    <div style={styles.bg}>

      {/* 🌌 AMBIENTE VIVO */}
      <div style={styles.ambient} />

      {/* 🧭 NAV MONASTERIO */}
      <div style={styles.nav}>
        <button onClick={() => setTab("temple")}>🧘 Templo</button>
        <button onClick={() => setTab("chef")}>🤖 Chef IA</button>
        <button onClick={() => setTab("community")}>🌿 Comunidad</button>
        <button onClick={() => setTab("market")}>🛒 Mercado</button>
        <button onClick={() => setTab("evolve")}>⚡ Evolución</button>
        <button onClick={() => setTab("profile")}>👤 Perfil</button>
      </div>

      {/* 🧘 TEMPLO */}
      {tab === "temple" && (
        <div style={styles.center}>
          <h1 style={styles.title}>Monasterio Vegan</h1>
          <p style={styles.subtitle}>
            Ecosistema de IA + Comunidad + Bienestar consciente
          </p>

          <div style={styles.glass}>
            🌿 Bienvenido al sistema vivo del Monasterio
          </div>

          <div style={styles.grid}>
            <div style={styles.cardSmall} onClick={() => setTab("chef")}>
              🤖 Chef IA
            </div>
            <div style={styles.cardSmall} onClick={() => setTab("community")}>
              🌿 Comunidad
            </div>
            <div style={styles.cardSmall} onClick={() => setTab("market")}>
              🛒 Marketplace
            </div>
          </div>
        </div>
      )}

      {/* 🤖 CHEF IA */}
      {tab === "chef" && (
        <div style={styles.card}>
          <h2>🤖 Chef IA (Oráculo)</h2>
          <p style={styles.muted}>
            Genera recetas veganas inteligentes en segundos
          </p>

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ej: brownie proteico vegano..."
            style={styles.input}
          />

          <button onClick={askChef} style={styles.button}>
            Invocar Chef IA
          </button>

          {loading && <p style={styles.muted}>🌿 Cocinando energía...</p>}

          {response && <pre style={styles.response}>{response}</pre>}
        </div>
      )}

      {/* 🌿 COMUNIDAD */}
      {tab === "community" && (
        <div style={styles.center}>
          <h2>🌿 Comunidad Monasterio</h2>
          <p style={styles.muted}>
            Recetas, hábitos y creación colectiva
          </p>

          <div style={styles.grid}>
            <div style={styles.cardSmall}>
              🥗 Smoothie energético hemp
            </div>
            <div style={styles.cardSmall}>
              🍲 Bowl proteico vegano
            </div>
            <div style={styles.cardSmall}>
              🧘 Ritual matinal consciente
            </div>
          </div>
        </div>
      )}

      {/* 🛒 MARKETPLACE */}
      {tab === "market" && (
        <div style={styles.center}>
          <h2>🛒 Marketplace</h2>
          <p style={styles.muted}>
            Economía interna del ecosistema Monasterio
          </p>

          <div style={styles.grid}>
            <div style={styles.cardSmall}>
              📘 Ebook recetas premium
            </div>
            <div style={styles.cardSmall}>
              🌱 Plan detox vegano
            </div>
            <div style={styles.cardSmall}>
              💪 Guía fitness hemp
            </div>
          </div>
        </div>
      )}

      {/* ⚡ EVOLUCIÓN */}
      {tab === "evolve" && (
        <div style={styles.center}>
          <h2>⚡ Evolución</h2>
          <p style={styles.muted}>
            Progreso físico + mental + energético
          </p>

          <div style={styles.glass}>
            🧬 Nivel actual: Monje Iniciado<br />
            🔋 Energía: 78%<br />
            🌿 Consumo consciente activo
          </div>
        </div>
      )}

      {/* 👤 PERFIL */}
      {tab === "profile" && (
        <div style={styles.center}>
          <h2>👤 Perfil</h2>
          <p style={styles.muted}>
            Identidad dentro del ecosistema
          </p>

          <div style={styles.glass}>
            Usuario: Monje Digital<br />
            Recetas creadas: 3<br />
            Comunidad: Activo<br />
            Rol: Explorador del Monasterio
          </div>
        </div>
      )}
    </div>
  );
}

/* 🌿 ESTILO MONASTERIO SYSTEM */
const styles: any = {
  bg: {
    minHeight: "100vh",
    background: "radial-gradient(circle at top, #06130f, #020203)",
    color: "#dfffea",
    fontFamily: "system-ui",
    padding: 20,
    overflow: "hidden",
    position: "relative",
  },

  ambient: {
    position: "fixed",
    inset: 0,
    background:
      "radial-gradient(circle at 30% 20%, rgba(44,255,154,0.12), transparent 40%), radial-gradient(circle at 70% 80%, rgba(0,255,180,0.08), transparent 50%)",
    filter: "blur(100px)",
    zIndex: 0,
  },

  nav: {
    display: "flex",
    justifyContent: "center",
    gap: 10,
    marginBottom: 25,
    position: "relative",
    zIndex: 2,
    flexWrap: "wrap",
  },

  center: {
    textAlign: "center",
    marginTop: 60,
    position: "relative",
    zIndex: 2,
  },

  title: {
    fontSize: 52,
    color: "#a6ffcb",
    fontWeight: 600,
  },

  subtitle: {
    opacity: 0.7,
  },

  glass: {
    marginTop: 25,
    padding: 18,
    borderRadius: 16,
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
  },

  card: {
    maxWidth: 800,
    margin: "auto",
    padding: 20,
    borderRadius: 16,
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    position: "relative",
    zIndex: 2,
  },

  input: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    marginTop: 10,
    background: "rgba(0,0,0,0.4)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "white",
  },

  button: {
    width: "100%",
    marginTop: 10,
    padding: 12,
    borderRadius: 12,
    background: "#2cff9a",
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
  },

  response: {
    marginTop: 15,
    whiteSpace: "pre-wrap",
  },

  muted: {
    opacity: 0.6,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: 12,
    marginTop: 20,
    maxWidth: 800,
    marginInline: "auto",
  },

  cardSmall: {
    padding: 16,
    borderRadius: 14,
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    cursor: "pointer",
  },
};