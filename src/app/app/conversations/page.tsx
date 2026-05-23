import { AppShell, StatusBadge } from "@/components/app-shell";
import { GoosePortrait } from "@/components/brand";
import { conversations } from "@/lib/data";

export default function ConversationsPage() {
  return (
    <AppShell active="Conversations">
      <section className="app-title">
        <h1>Conversations</h1>
        <p>Centralisez les messages du site web, SMS, courriel, Messenger, Instagram et formulaires.</p>
      </section>
      <div className="inbox-layout">
        <aside className="panel">
          <h3>Inbox</h3>
          <div className="list">
            {conversations.map((item) => (
              <article className="conversation-item" key={item.name}>
                <strong>{item.name}</strong>
                <span>{item.company} · {item.channel}</span>
                <StatusBadge>{item.status}</StatusBadge>
                <small>{item.priority} · {item.last}</small>
              </article>
            ))}
          </div>
        </aside>
        <article className="panel">
          <h3>Marie Tremblay</h3>
          <p><strong>Besoin :</strong> Consultation bien-être · <strong>Score :</strong> 88</p>
          <div className="list">
            <div className="chat-bubble">Bonjour, j’aimerais savoir si vous avez des disponibilités cette semaine.</div>
            <div className="chat-bubble ai">Bonjour Marie ! Oui, nous pouvons vous proposer jeudi à 10h15 ou vendredi à 14h. Quel moment vous convient le mieux ?</div>
            <div className="chat-bubble">Jeudi matin serait parfait.</div>
          </div>
          <div className="button-row">
            <button className="btn btn-primary">Répondre avec l’IA</button>
            <button className="btn btn-secondary">Prendre le relais</button>
          </div>
        </article>
        <aside className="panel assistant-card" style={{ gridTemplateColumns: "80px 1fr" }}>
          <GoosePortrait small />
          <div>
            <p className="eyebrow">Suggestions IA</p>
            <h3>Prochaine action</h3>
            <p>Confirmer jeudi 10h15 et envoyer un rappel automatique 24h avant.</p>
            <button className="btn btn-primary">Utiliser la suggestion</button>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
