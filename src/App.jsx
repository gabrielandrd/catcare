import { useState, useEffect, useRef } from "react";

const CAT_EMOJIS = ["🐱", "😺", "😸", "🐾", "🐈", "😻"];

const TASK_TEMPLATES = [
  { id: "feed-morning", icon: "🍽️", label: "Café da manhã", category: "feed", time: "08:00" },
  { id: "feed-lunch", icon: "🥣", label: "Almoço", category: "feed", time: "12:00" },
  { id: "feed-dinner", icon: "🍖", label: "Janta", category: "feed", time: "18:00" },
  { id: "litter", icon: "🪣", label: "Limpar caixinha", category: "litter", time: "09:00" },
  { id: "water", icon: "💧", label: "Trocar água", category: "water", time: "08:00" },
  { id: "play", icon: "🧶", label: "Hora de brincar", category: "play", time: "19:00" },
];

function PawPrint({ style }) {
  return (
    <svg viewBox="0 0 40 40" style={{ width: 18, height: 18, opacity: 0.15, ...style }}>
      <ellipse cx="20" cy="30" rx="9" ry="7" fill="currentColor" />
      <ellipse cx="8" cy="20" rx="5" ry="6" fill="currentColor" />
      <ellipse cx="32" cy="20" rx="5" ry="6" fill="currentColor" />
      <ellipse cx="13" cy="12" rx="4" ry="5" fill="currentColor" />
      <ellipse cx="27" cy="12" rx="4" ry="5" fill="currentColor" />
    </svg>
  );
}

function ConfettiPop({ active }) {
  const pieces = ["🐾", "⭐", "✨", "💛", "🧡"];
  if (!active) return null;
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", borderRadius: "inherit" }}>
      {pieces.map((p, i) => (
        <span key={i} style={{
          position: "absolute",
          left: `${15 + i * 17}%`,
          top: "50%",
          fontSize: 14,
          animation: `confettiFly 0.8s ease-out forwards`,
          animationDelay: `${i * 0.08}s`,
          opacity: 0,
        }}>{p}</span>
      ))}
    </div>
  );
}

function TaskCard({ task, onToggle, onDelete }) {
  const [popping, setPopping] = useState(false);
  const [removing, setRemoving] = useState(false);

  const handleToggle = () => {
    if (!task.done) {
      setPopping(true);
      setTimeout(() => setPopping(false), 900);
    }
    onToggle(task.id);
  };

  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => onDelete(task.id), 300);
  };

  return (
    <div style={{
      position: "relative",
      background: task.done
        ? "linear-gradient(135deg, #f0ebe3 0%, #e8e0d5 100%)"
        : "linear-gradient(135deg, #fffaf4 0%, #fff5e8 100%)",
      borderRadius: 20,
      padding: "14px 16px",
      marginBottom: 10,
      display: "flex",
      alignItems: "center",
      gap: 14,
      boxShadow: task.done
        ? "0 2px 8px rgba(180,150,110,0.10)"
        : "0 4px 16px rgba(180,150,110,0.18)",
      border: `1.5px solid ${task.done ? "#ddd5c5" : "#f0d9b5"}`,
      transition: "all 0.3s cubic-bezier(.4,0,.2,1)",
      opacity: removing ? 0 : 1,
      transform: removing ? "translateX(60px)" : "translateX(0)",
      overflow: "hidden",
    }}>
      <ConfettiPop active={popping} />

      <button
        onClick={handleToggle}
        style={{
          width: 34,
          height: 34,
          borderRadius: "50%",
          border: `2.5px solid ${task.done ? "#c8a97a" : "#e0b87a"}`,
          background: task.done
            ? "linear-gradient(135deg, #c8a97a, #e8c590)"
            : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          flexShrink: 0,
          transition: "all 0.25s ease",
          fontSize: 16,
          transform: task.done && popping ? "scale(1.2)" : "scale(1)",
        }}
      >
        {task.done ? "✓" : ""}
      </button>

      <span style={{ fontSize: 22, flexShrink: 0 }}>{task.icon}</span>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: "'Nunito', sans-serif",
          fontWeight: 700,
          fontSize: 15,
          color: task.done ? "#a08060" : "#5c3d1e",
          textDecoration: task.done ? "line-through" : "none",
          opacity: task.done ? 0.7 : 1,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}>{task.label}</div>
        <div style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: 12,
          color: "#b8956a",
          marginTop: 2,
        }}>
          {task.time} {task.done && task.completedAt ? `· feito às ${task.completedAt}` : ""}
        </div>
      </div>

      <button
        onClick={handleDelete}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: 16,
          opacity: 0.35,
          padding: "4px 6px",
          borderRadius: 8,
          transition: "opacity 0.2s",
          flexShrink: 0,
        }}
        onMouseEnter={e => e.target.style.opacity = 0.7}
        onMouseLeave={e => e.target.style.opacity = 0.35}
      >×</button>
    </div>
  );
}

function CatMood({ done, total }) {
  const pct = total === 0 ? 0 : done / total;
  const moods = [
    { emoji: "😴", msg: "Miau... tô com fome!" },
    { emoji: "😿", msg: "Cadê meu petisco?" },
    { emoji: "😺", msg: "Já tá melhorando!" },
    { emoji: "😸", msg: "Quase tudo feito!" },
    { emoji: "😻", msg: "Sou o gato mais feliz!" },
  ];
  const idx = Math.min(Math.floor(pct * moods.length), moods.length - 1);
  const mood = moods[idx];

  return (
    <div style={{
      background: "linear-gradient(135deg, #fff8ee 0%, #ffefd4 100%)",
      borderRadius: 24,
      padding: "20px 24px",
      marginBottom: 20,
      textAlign: "center",
      border: "1.5px solid #f5ddb0",
      boxShadow: "0 4px 20px rgba(200,160,90,0.12)",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: 10, right: 14, opacity: 0.08, fontSize: 60 }}>🐱</div>
      <div style={{ fontSize: 52, marginBottom: 6, animation: "catBounce 2s ease-in-out infinite" }}>{mood.emoji}</div>
      <div style={{
        fontFamily: "'Nunito', sans-serif",
        fontWeight: 800,
        fontSize: 15,
        color: "#7a4f2a",
      }}>{mood.msg}</div>
      <div style={{ marginTop: 12 }}>
        <div style={{
          height: 8,
          background: "#f0dfc0",
          borderRadius: 99,
          overflow: "hidden",
        }}>
          <div style={{
            height: "100%",
            width: `${pct * 100}%`,
            background: "linear-gradient(90deg, #e8a050, #f5c070)",
            borderRadius: 99,
            transition: "width 0.5s cubic-bezier(.4,0,.2,1)",
          }} />
        </div>
        <div style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: 12,
          color: "#c08050",
          marginTop: 5,
        }}>{done} de {total} tarefas concluídas</div>
      </div>
    </div>
  );
}

function AddTaskSheet({ onAdd, onClose }) {
  const [label, setLabel] = useState("");
  const [icon, setIcon] = useState("🍽️");
  const [time, setTime] = useState("08:00");
  const icons = ["🍽️","🥣","🍖","🪣","💧","🧶","💊","🛁","🪮","🐾","⭐","💛"];

  const handle = () => {
    if (!label.trim()) return;
    onAdd({ label: label.trim(), icon, time });
    onClose();
  };

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(80,50,20,0.3)",
      backdropFilter: "blur(4px)",
      zIndex: 100,
      display: "flex",
      alignItems: "flex-end",
      animation: "fadeIn 0.2s ease",
    }} onClick={onClose}>
      <div style={{
        width: "100%",
        maxWidth: 420,
        margin: "0 auto",
        background: "#fffaf4",
        borderRadius: "28px 28px 0 0",
        padding: "24px 24px 36px",
        boxShadow: "0 -8px 40px rgba(150,100,40,0.2)",
        animation: "slideUp 0.3s cubic-bezier(.4,0,.2,1)",
      }} onClick={e => e.stopPropagation()}>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div style={{ width: 40, height: 4, background: "#e0c89a", borderRadius: 99, margin: "0 auto 16px" }} />
          <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: 18, color: "#5c3d1e" }}>
            Nova Tarefa 🐾
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 700, color: "#a07040", marginBottom: 8 }}>Ícone</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {icons.map(ic => (
              <button key={ic} onClick={() => setIcon(ic)} style={{
                fontSize: 22,
                background: ic === icon ? "#f5ddb0" : "#fff5e8",
                border: `2px solid ${ic === icon ? "#e0a850" : "#f0d9b5"}`,
                borderRadius: 12,
                padding: "6px 10px",
                cursor: "pointer",
                transition: "all 0.15s",
              }}>{ic}</button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 700, color: "#a07040", marginBottom: 8 }}>Nome</div>
          <input
            value={label}
            onChange={e => setLabel(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handle()}
            placeholder="ex: Ração da tarde..."
            style={{
              width: "100%",
              padding: "12px 16px",
              borderRadius: 16,
              border: "2px solid #f0d9b5",
              background: "#fff8ee",
              fontFamily: "'Nunito', sans-serif",
              fontSize: 15,
              color: "#5c3d1e",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 700, color: "#a07040", marginBottom: 8 }}>Horário</div>
          <input
            type="time"
            value={time}
            onChange={e => setTime(e.target.value)}
            style={{
              padding: "12px 16px",
              borderRadius: 16,
              border: "2px solid #f0d9b5",
              background: "#fff8ee",
              fontFamily: "'Nunito', sans-serif",
              fontSize: 15,
              color: "#5c3d1e",
              outline: "none",
            }}
          />
        </div>

        <button onClick={handle} style={{
          width: "100%",
          padding: "16px",
          borderRadius: 18,
          border: "none",
          background: "linear-gradient(135deg, #e8a050, #f5c070)",
          color: "#fff",
          fontFamily: "'Nunito', sans-serif",
          fontWeight: 900,
          fontSize: 16,
          cursor: "pointer",
          boxShadow: "0 4px 16px rgba(220,140,50,0.35)",
          transition: "transform 0.15s, box-shadow 0.15s",
        }}
          onMouseDown={e => { e.target.style.transform = "scale(0.97)"; e.target.style.boxShadow = "0 2px 8px rgba(220,140,50,0.25)"; }}
          onMouseUp={e => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = "0 4px 16px rgba(220,140,50,0.35)"; }}
        >
          Adicionar 🐱
        </button>
      </div>
    </div>
  );
}

export default function CatCare() {
  const [tasks, setTasks] = useState(() =>
    TASK_TEMPLATES.map((t, i) => ({ ...t, done: false, completedAt: null, uid: i }))
  );
  const [tab, setTab] = useState("today");
  const [showAdd, setShowAdd] = useState(false);
  const [catEmoji] = useState(() => CAT_EMOJIS[Math.floor(Math.random() * CAT_EMOJIS.length)]);
  const uidRef = useRef(100);

  const today = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  const done = tasks.filter(t => t.done).length;
  const history = tasks.filter(t => t.done);

  const toggle = (id) => {
    const now = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    setTasks(ts => ts.map(t => t.id === id ? { ...t, done: !t.done, completedAt: !t.done ? now : null } : t));
  };

  const deleteTask = (id) => {
    setTasks(ts => ts.filter(t => t.id !== id));
  };

  const addTask = ({ label, icon, time }) => {
    const uid = ++uidRef.current;
    setTasks(ts => [...ts, {
      id: `custom-${uid}`,
      uid,
      icon,
      label,
      time,
      category: "custom",
      done: false,
      completedAt: null,
    }]);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #fdf6ec 0%, #f9ede0 50%, #f5e5d0 100%)",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      padding: "0 0 40px",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes catBounce {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes confettiFly {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          100% { transform: translateY(-50px) scale(0.5) rotate(30deg); opacity: 0; }
        }
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes pawFloat {
          0%,100% { transform: translateY(0) rotate(-10deg); opacity: 0.08; }
          50% { transform: translateY(-12px) rotate(5deg); opacity: 0.14; }
        }
        input::placeholder { color: #c8a878; opacity: 1; }
        ::-webkit-scrollbar { width: 0; }
      `}</style>

      <div style={{ width: "100%", maxWidth: 420, position: "relative" }}>

        {/* Decorative paws */}
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{
            position: "fixed",
            top: `${10 + i * 18}%`,
            right: `${2 + (i % 2) * 3}%`,
            color: "#c8903a",
            animation: `pawFloat ${3 + i * 0.5}s ease-in-out infinite`,
            animationDelay: `${i * 0.6}s`,
            zIndex: 0,
            pointerEvents: "none",
          }}>
            <PawPrint />
          </div>
        ))}

        {/* Header */}
        <div style={{
          padding: "52px 24px 20px",
          position: "relative",
          zIndex: 1,
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 900,
                fontSize: 28,
                color: "#5c3d1e",
                letterSpacing: "-0.5px",
              }}>CatCare {catEmoji}</div>
              <div style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: 13,
                color: "#b8906a",
                marginTop: 2,
                textTransform: "capitalize",
              }}>{today}</div>
            </div>
            <button
              onClick={() => setShowAdd(true)}
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                border: "none",
                background: "linear-gradient(135deg, #e8a050, #f5c070)",
                color: "#fff",
                fontSize: 24,
                cursor: "pointer",
                boxShadow: "0 4px 16px rgba(220,140,50,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "transform 0.15s",
                lineHeight: 1,
              }}
              onMouseDown={e => e.currentTarget.style.transform = "scale(0.92)"}
              onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}
            >+</button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex",
          margin: "0 24px 20px",
          background: "#f0e4cc",
          borderRadius: 16,
          padding: 4,
          zIndex: 1,
          position: "relative",
        }}>
          {[["today","🐾 Hoje"], ["history","📋 Histórico"]].map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)} style={{
              flex: 1,
              padding: "10px",
              borderRadius: 12,
              border: "none",
              background: tab === key
                ? "linear-gradient(135deg, #e8a050, #f5c070)"
                : "transparent",
              color: tab === key ? "#fff" : "#b8906a",
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 800,
              fontSize: 14,
              cursor: "pointer",
              transition: "all 0.2s ease",
              boxShadow: tab === key ? "0 2px 10px rgba(220,140,50,0.3)" : "none",
            }}>{label}</button>
          ))}
        </div>

        {/* Content */}
        <div style={{ padding: "0 24px", position: "relative", zIndex: 1 }}>
          {tab === "today" && (
            <>
              <CatMood done={done} total={tasks.length} />
              <div style={{
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 800,
                fontSize: 13,
                color: "#c09060",
                textTransform: "uppercase",
                letterSpacing: "0.8px",
                marginBottom: 12,
              }}>Tarefas do dia</div>
              {tasks.length === 0 ? (
                <div style={{
                  textAlign: "center",
                  padding: "40px 20px",
                  fontFamily: "'Nunito', sans-serif",
                  color: "#c8a878",
                  fontSize: 15,
                }}>
                  <div style={{ fontSize: 48, marginBottom: 10 }}>😺</div>
                  Nenhuma tarefa ainda!<br />Adicione com o botão +
                </div>
              ) : (
                tasks.map(task => (
                  <TaskCard key={task.uid ?? task.id} task={task} onToggle={toggle} onDelete={deleteTask} />
                ))
              )}
            </>
          )}

          {tab === "history" && (
            <>
              <div style={{
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 800,
                fontSize: 13,
                color: "#c09060",
                textTransform: "uppercase",
                letterSpacing: "0.8px",
                marginBottom: 12,
              }}>Concluídas hoje</div>
              {history.length === 0 ? (
                <div style={{
                  textAlign: "center",
                  padding: "40px 20px",
                  fontFamily: "'Nunito', sans-serif",
                  color: "#c8a878",
                  fontSize: 15,
                }}>
                  <div style={{ fontSize: 48, marginBottom: 10 }}>😿</div>
                  Nenhuma tarefa concluída ainda.<br />Vamos lá! 🐾
                </div>
              ) : (
                history.map(task => (
                  <div key={task.uid ?? task.id} style={{
                    background: "linear-gradient(135deg, #f5ede0, #ede0cd)",
                    borderRadius: 18,
                    padding: "14px 16px",
                    marginBottom: 10,
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    border: "1.5px solid #ddd0b8",
                  }}>
                    <span style={{ fontSize: 22 }}>{task.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 15, color: "#8a6040" }}>
                        {task.label}
                      </div>
                      <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: 12, color: "#b8956a" }}>
                        Concluído às {task.completedAt}
                      </div>
                    </div>
                    <span style={{ fontSize: 18 }}>✅</span>
                  </div>
                ))
              )}

              {history.length > 0 && (
                <div style={{
                  marginTop: 16,
                  background: "linear-gradient(135deg, #fff8ee, #ffefd4)",
                  borderRadius: 18,
                  padding: "16px 20px",
                  border: "1.5px solid #f5ddb0",
                  textAlign: "center",
                }}>
                  <div style={{ fontSize: 32, marginBottom: 6 }}>
                    {history.length === tasks.length ? "🎉" : "⭐"}
                  </div>
                  <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 15, color: "#7a4f2a" }}>
                    {history.length === tasks.length
                      ? "Todas as tarefas feitas! Miau!"
                      : `${history.length} de ${tasks.length} concluídas`}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {showAdd && <AddTaskSheet onAdd={addTask} onClose={() => setShowAdd(false)} />}
    </div>
  );
}