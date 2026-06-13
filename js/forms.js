function addExp() {
    const id = Date.now();
    state.exps.push({ id, cargo: '', empresa: '', periodo: '', desc: '' });
    renderExpList(); renderCV();
}
function removeExp(id) { state.exps = state.exps.filter(e => e.id !== id); renderExpList(); renderCV(); }
function renderExpList() {
    const el = document.getElementById('exp-list');
    el.innerHTML = state.exps.map(e => `
    <div class="entry-card">
      <span class="remove" onclick="removeExp(${e.id})"><i class="ti ti-x" aria-hidden="true"></i></span>
      <div style="display:grid;gap:6px">
        <input style="font-size:12px;padding:5px 8px;border-radius:6px;border:0.5px solid var(--color-border-tertiary);background:var(--color-background-primary);color:var(--color-text-primary)" placeholder="Cargo" value="${e.cargo}" oninput="state.exps.find(x=>x.id==${e.id}).cargo=this.value;renderCV()">
        <input style="font-size:12px;padding:5px 8px;border-radius:6px;border:0.5px solid var(--color-border-tertiary);background:var(--color-background-primary);color:var(--color-text-primary)" placeholder="Empresa" value="${e.empresa}" oninput="state.exps.find(x=>x.id==${e.id}).empresa=this.value;renderCV()">
        <input style="font-size:12px;padding:5px 8px;border-radius:6px;border:0.5px solid var(--color-border-tertiary);background:var(--color-background-primary);color:var(--color-text-primary)" placeholder="Período (ex: Jan 2022 – Atual)" value="${e.periodo}" oninput="state.exps.find(x=>x.id==${e.id}).periodo=this.value;renderCV()">
        <textarea style="font-size:12px;padding:5px 8px;border-radius:6px;border:0.5px solid var(--color-border-tertiary);background:var(--color-background-primary);color:var(--color-text-primary);resize:vertical;min-height:48px" placeholder="Descrição das atividades..." oninput="state.exps.find(x=>x.id==${e.id}).desc=this.value;renderCV()">${e.desc}</textarea>
      </div>
    </div>`).join('');
}
