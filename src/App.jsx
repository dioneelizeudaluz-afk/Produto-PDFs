export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#FBF7F1', color: '#3A3A3A', padding: 40, fontFamily: 'system-ui, sans-serif' }}>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 16 }}>
        OLÁ — se vês isto, o React está a funcionar
      </h1>
      <p style={{ fontSize: 16 }}>
        Este é um teste de isolamento. Se esta mensagem aparecer, o problema estava na configuração
        e não nos componentes. Substitui este App.jsx pelo original depois de confirmares.
      </p>
    </div>
  );
}