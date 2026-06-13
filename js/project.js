export class project { }

function addProj() {
  const id = Date.now();
  state.projs.push({ id, nome: '', desc: '' });
  renderProjList(); renderCV();
}
function removeProj(id) { state.projs = state.projs.filter(e => e.id !== id); renderProjList(); renderCV(); }
function renderProjList() {
  const el = document.getElementById('proj-list');
  el.innerHTML = state.projs.map(e => `
    <div class="entry-card">
      <span class="remove" onclick="removeProj(${e.id})"><i class="ti ti-x" aria-hidden="true"></i></span>
      <div style="display:grid;gap:6px">
        <input style="font-size:12px;padding:5px 8px;border-radius:6px;border:0.5px solid var(--color-border-tertiary);background:var(--color-background-primary);color:var(--color-text-primary)" placeholder="Nome do projeto" value="${e.nome}" oninput="state.projs.find(x=>x.id==${e.id}).nome=this.value;renderCV()">
        <textarea style="font-size:12px;padding:5px 8px;border-radius:6px;border:0.5px solid var(--color-border-tertiary);background:var(--color-background-primary);color:var(--color-text-primary);resize:vertical;min-height:48px" placeholder="Descrição..." oninput="state.projs.find(x=>x.id==${e.id}).desc=this.value;renderCV()">${e.desc}</textarea>
      </div>
    </div>`).join('');
}
