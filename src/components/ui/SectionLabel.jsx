export default function SectionLabel({ children }) {
  return (
    <div className="section-eyebrow">
      <span style={{ width: 24, height: 1, background: 'var(--accent)', display: 'inline-block', borderRadius: 2 }} />
      {children}
      <span style={{ width: 24, height: 1, background: 'var(--accent)', display: 'inline-block', borderRadius: 2 }} />
    </div>
  );
}
