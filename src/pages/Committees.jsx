import { COMMITTEES } from '../config/site';

export default function Committees() {
  return (
    <section className='container'>
      <h1>Committees</h1>
      <p>Detailed briefs, strategic goals, and prep pointers for every council.</p>
      <div className='cards'>
        {COMMITTEES.map((c) => (
          <article key={c.name} className='card'>
            <h3>{c.name}</h3>
            <p><strong>Agenda:</strong> {c.agenda}</p>
            <p>{c.brief.overview}</p>
            <p><strong>Objectives</strong></p>
            <ul>{c.brief.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
            <p><strong>Suggested Research</strong></p>
            <ul>{c.brief.resources.map((r) => <li key={r}>{r}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
