function addCert() {
    const id = Date.now();
    state.certs.push({ id, nome: '', inst: '', ano: '' });
    renderCertList(); renderCV();
}
function removeCert(id) { state.certs = state.certs.filter(e => e.id !== id); renderCertList(); renderCV(); }
function renderCertList() {
    const el = document.getElementById('cert-list');
    el.innerHTML = state.certs.map(e => `
    <div class="entry-card">
      <span class="remove" onclick="removeCert(${e.id})"><i class="ti ti-x" aria-hidden="true"></i></span>
      <div style="display:grid;gap:6px">
        <input style="font-size:12px;padding:5px 8px;border-radius:6px;border:0.5px solid var(--color-border-tertiary);background:var(--color-background-primary);color:var(--color-text-primary)" placeholder="Nome do certificado" value="${e.nome}" oninput="state.certs.find(x=>x.id==${e.id}).nome=this.value;renderCV()">
        <input style="font-size:12px;padding:5px 8px;border-radius:6px;border:0.5px solid var(--color-border-tertiary);background:var(--color-background-primary);color:var(--color-text-primary)" placeholder="Instituição" value="${e.inst}" oninput="state.certs.find(x=>x.id==${e.id}).inst=this.value;renderCV()">
        <input style="font-size:12px;padding:5px 8px;border-radius:6px;border:0.5px solid var(--color-border-tertiary);background:var(--color-background-primary);color:var(--color-text-primary)" placeholder="Ano" value="${e.ano}" oninput="state.certs.find(x=>x.id==${e.id}).ano=this.value;renderCV()">
      </div>
    </div>`).join('');
}