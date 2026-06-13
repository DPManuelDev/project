let state = {
  template: 'classico',
  color: '#7F77DD',
  colorLight: '#EEEDFE',
  sections: { pessoal: true, resumo: true, experiencia: true, formacao: true, habilidades: true, idiomas: false, certificados: false, projetos: false },
  exps: [],
  edus: [],
  certs: [],
  projs: []
};

//Navegação das abas
function switchTab(name) {
  document.querySelectorAll('.step-tab').forEach((t, i) => {
    const tabs = ['modelo', 'secoes', 'dados'];
    t.classList.toggle('active', tabs[i] === name);
  });
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
}
///////////////////////////////////////////////////

//Templates

function selectTemplate(t) {
  state.template = t;
  document.querySelectorAll('.template-card').forEach(c => c.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  renderCV();
}

function selectColor(c, cl) {
  state.color = c; state.colorLight = cl;
  document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  renderCV();
}

//SECTIONS////////////////////////////////////////
function toggleSection(name) {
  state.sections[name] = !state.sections[name];
  const sw = document.getElementById('sw-' + name);
  sw.classList.toggle('on', state.sections[name]);
  const form = document.getElementById('form-' + name);
  if (form) form.style.display = state.sections[name] ? '' : 'none';
  renderCV();
}

/////////////////////////////////////////////////////

//form ///////////////////////////////////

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
/////////////////////////////////////////////////////////////

//Formacao/////////////////////////////////////////////
function addEdu() {
  const id = Date.now();
  state.edus.push({ id, curso: '', inst: '', periodo: '' });
  renderEduList(); renderCV();
}
function removeEdu(id) { state.edus = state.edus.filter(e => e.id !== id); renderEduList(); renderCV(); }
function renderEduList() {
  const el = document.getElementById('edu-list');
  el.innerHTML = state.edus.map(e => `
    <div class="entry-card">
      <span class="remove" onclick="removeEdu(${e.id})"><i class="ti ti-x" aria-hidden="true"></i></span>
      <div style="display:grid;gap:6px">
        <input style="font-size:12px;padding:5px 8px;border-radius:6px;border:0.5px solid var(--color-border-tertiary);background:var(--color-background-primary);color:var(--color-text-primary)" placeholder="Curso / Grau" value="${e.curso}" oninput="state.edus.find(x=>x.id==${e.id}).curso=this.value;renderCV()">
        <input style="font-size:12px;padding:5px 8px;border-radius:6px;border:0.5px solid var(--color-border-tertiary);background:var(--color-background-primary);color:var(--color-text-primary)" placeholder="Instituição" value="${e.inst}" oninput="state.edus.find(x=>x.id==${e.id}).inst=this.value;renderCV()">
        <input style="font-size:12px;padding:5px 8px;border-radius:6px;border:0.5px solid var(--color-border-tertiary);background:var(--color-background-primary);color:var(--color-text-primary)" placeholder="Período" value="${e.periodo}" oninput="state.edus.find(x=>x.id==${e.id}).periodo=this.value;renderCV()">
      </div>
    </div>`).join('');
}
/////////////////////////////////////////////////////////


//Certificate//////////////////////////////////////////
function addCert() {
  const id = Date.now();
  state.certs.push({ id, nome: '', inst: '', ano: '' });
  renderCertList(); renderCV();
}
function removeCert(id) { state.certs = state.certs.filter(e => e.id !== id); renderCertList(); renderCV(); }

function renderCertList() {
  const cl = document.getElementById('cert-list');
  cl.innerHTML = state.certs.map(e => `
    <div class="entry-card">
      <span class="remove" onclick="removeCert(${e.id})"><i class="ti ti-x" aria-hidden="true"></i></span>
      <div style="display:grid;gap:6px">
        <input style="font-size:12px;padding:5px 8px;border-radius:6px;border:0.5px solid var(--color-border-tertiary);background:var(--color-background-primary);color:var(--color-text-primary)" placeholder="Nome do certificado" value="${e.nome}" oninput="state.certs.find(x=>x.id==${e.id}).nome=this.value;renderCV()">
        <input style="font-size:12px;padding:5px 8px;border-radius:6px;border:0.5px solid var(--color-border-tertiary);background:var(--color-background-primary);color:var(--color-text-primary)" placeholder="Instituição" value="${e.inst}" oninput="state.certs.find(x=>x.id==${e.id}).inst=this.value;renderCV()">
        <input style="font-size:12px;padding:5px 8px;border-radius:6px;border:0.5px solid var(--color-border-tertiary);background:var(--color-background-primary);color:var(--color-text-primary)" placeholder="Ano" value="${e.ano}" oninput="state.certs.find(x=>x.id==${e.id}).ano=this.value;renderCV()">
      </div>
    </div>`).join('');
}
////////////////////////////////////////////////////////////////

///PROJECTO /////////////////////////////////////////////////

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
//CV-RENDERER(GERAR CURRICULUM)/////////////////////////////////////////////////////////////////////////////////

function g(id) { return (document.getElementById(id) || {}).value || ''; }


//MOSTRAR SECÇÕES/////////////

function buildSections() {
  const s = state.sections;
  const c = state.color;
  const cl = state.colorLight;

  const skills = g('skills') ? g('skills').split(',').map(sk => `<span style="display:inline-block;background:${cl};color:${c};padding:2px 8px;border-radius:10px;font-size:10px;margin:2px 2px 2px 0">${sk.trim()}</span>`).join('') : '';
  const idiomas = g('idiomas') ? g('idiomas').split(',').map(i => `<li style="font-size:11px;color:#444;margin-bottom:2px">${i.trim()}</li>`).join('') : '';

  const expHTML = state.exps.map(e => `<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;align-items:baseline"><span style="font-weight:500;font-size:12px;color:#222">${e.cargo || 'Cargo'}</span><span style="font-size:10px;color:#888">${e.periodo}</span></div><div style="font-size:11px;color:${c};margin:1px 0">${e.empresa}</div><div style="font-size:11px;color:#555;margin-top:2px;line-height:1.5">${e.desc}</div></div>`).join('');

  const eduHTML = state.edus.map(e => `<div style="margin-bottom:8px"><div style="display:flex;justify-content:space-between;align-items:baseline"><span style="font-weight:500;font-size:12px;color:#222">${e.curso || 'Curso'}</span><span style="font-size:10px;color:#888">${e.periodo}</span></div><div style="font-size:11px;color:${c}">${e.inst}</div></div>`).join('');

  const certHTML = state.certs.map(e => `<div style="margin-bottom:6px"><span style="font-weight:500;font-size:12px;color:#222">${e.nome}</span><span style="font-size:11px;color:#888"> — ${e.inst} ${e.ano}</span></div>`).join('');
  const projHTML = state.projs.map(e => `<div style="margin-bottom:8px"><div style="font-weight:500;font-size:12px;color:#222">${e.nome}</div><div style="font-size:11px;color:#555;line-height:1.5">${e.desc}</div></div>`).join('');

  const sec = (key, html, title, icon) => s[key] && html ? `<div style="margin-bottom:16px"><div style="font-size:10px;font-weight:500;color:${c};text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid ${cl};padding-bottom:3px;margin-bottom:8px">${icon} ${title}</div>${html}</div>` : '';

  return {
    nome: g('nome') || 'Seu Nome',
    cargo: g('cargo') || 'Cargo / Título',
    email: g('email'), tel: g('telefone'), local: g('local'), link: g('linkedin'),
    resumo: s.resumo ? g('resumo') : '',
    expHTML: s.experiencia ? expHTML : '',
    eduHTML: s.formacao ? eduHTML : '',
    skillsHTML: s.habilidades ? skills : '',
    idiomasHTML: s.idiomas ? idiomas : '',
    certHTML: s.certificados ? certHTML : '',
    projHTML: s.projetos ? projHTML : '',
    sec, c, cl
  };
}

///RENDERIZAR CV /////////////////////////

function renderCV() {
  const d = buildSections();
  const c = d.c;
  const cl = d.cl;
  const contactRow = [d.email, d.tel, d.local, d.link].filter(Boolean).map(x => `<span style="margin-right:10px;font-size:10px">${x}</span>`).join('');

  let html = '';

  if (state.template === 'classico') {
    html = `<div style="display:flex;min-height:500px;font-family:Georgia,serif">
      <div style="width:32%;background:#2C2C2A;padding:20px 16px;color:#fff">
        <div style="width:60px;height:60px;border-radius:50%;background:${c};display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:bold;color:#fff;margin:0 auto 12px">${d.nome.charAt(0)}</div>
        <div style="text-align:center;margin-bottom:20px"><div style="font-size:14px;font-weight:bold">${d.nome}</div><div style="font-size:10px;color:#aaa;margin-top:3px">${d.cargo}</div></div>
        ${d.email ? `<div style="font-size:10px;color:#ccc;margin-bottom:4px">✉ ${d.email}</div>` : ''}
        ${d.tel ? `<div style="font-size:10px;color:#ccc;margin-bottom:4px">📞 ${d.tel}</div>` : ''}
        ${d.local ? `<div style="font-size:10px;color:#ccc;margin-bottom:4px">📍 ${d.local}</div>` : ''}
        ${d.link ? `<div style="font-size:10px;color:#aaa;margin-bottom:16px;word-break:break-all">${d.link}</div>` : ''}
        ${d.skillsHTML ? `<div style="margin-top:12px"><div style="font-size:9px;text-transform:uppercase;letter-spacing:1px;color:#888;margin-bottom:6px">Habilidades</div><div>${d.skillsHTML.replace(/background:[^;]+;color:[^;]+;/g, `background:#444;color:#fff;`)}</div></div>` : ''}
        ${d.idiomasHTML ? `<div style="margin-top:12px"><div style="font-size:9px;text-transform:uppercase;letter-spacing:1px;color:#888;margin-bottom:6px">Idiomas</div><ul style="padding-left:12px;color:#ccc">${d.idiomasHTML}</ul></div>` : ''}
      </div>
      <div style="flex:1;padding:24px 20px;background:#fff">
        ${d.resumo ? `<div style="margin-bottom:16px;padding-bottom:12px;border-bottom:2px solid ${cl}"><p style="font-size:11px;color:#555;line-height:1.7;font-style:italic">${d.resumo}</p></div>` : ''}
        ${d.expHTML ? `<div style="margin-bottom:16px"><div style="font-size:10px;font-weight:bold;color:${c};text-transform:uppercase;letter-spacing:1px;border-left:3px solid ${c};padding-left:8px;margin-bottom:8px">Experiência Profissional</div>${d.expHTML}</div>` : ''}
        ${d.eduHTML ? `<div style="margin-bottom:16px"><div style="font-size:10px;font-weight:bold;color:${c};text-transform:uppercase;letter-spacing:1px;border-left:3px solid ${c};padding-left:8px;margin-bottom:8px">Formação Académica</div>${d.eduHTML}</div>` : ''}
        ${d.certHTML ? `<div style="margin-bottom:16px"><div style="font-size:10px;font-weight:bold;color:${c};text-transform:uppercase;letter-spacing:1px;border-left:3px solid ${c};padding-left:8px;margin-bottom:8px">Certificados</div>${d.certHTML}</div>` : ''}
        ${d.projHTML ? `<div style="margin-bottom:16px"><div style="font-size:10px;font-weight:bold;color:${c};text-transform:uppercase;letter-spacing:1px;border-left:3px solid ${c};padding-left:8px;margin-bottom:8px">Projetos</div>${d.projHTML}</div>` : ''}
      </div>
    </div>`;
  }
  else if (state.template === 'moderno') {
    html = `<div style="font-family:Arial,sans-serif;background:#fff">
      <div style="background:${c};padding:24px 28px;color:#fff">
        <div style="font-size:22px;font-weight:bold;letter-spacing:.5px">${d.nome}</div>
        <div style="font-size:12px;opacity:.85;margin-top:3px">${d.cargo}</div>
        <div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:4px 0">${contactRow.replace(/font-size:10px/g, 'font-size:10px;color:#fff;opacity:.85')}</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 260px;gap:0">
        <div style="padding:20px 24px;border-right:1px solid #eee">
          ${d.resumo ? `<p style="font-size:11px;color:#555;line-height:1.7;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid #eee">${d.resumo}</p>` : ''}
          ${d.expHTML ? d.sec('experiencia', d.expHTML, 'Experiência Profissional', '') : ''}
          ${d.eduHTML ? d.sec('formacao', d.eduHTML, 'Formação Académica', '') : ''}
          ${d.certHTML ? d.sec('certificados', d.certHTML, 'Certificados', '') : ''}
          ${d.projHTML ? d.sec('projetos', d.projHTML, 'Projetos', '') : ''}
        </div>
        <div style="padding:20px 16px;background:#fafafa">
          ${d.skillsHTML ? `<div style="margin-bottom:16px"><div style="font-size:10px;font-weight:500;color:${c};text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">Habilidades</div><div>${d.skillsHTML}</div></div>` : ''}
          ${d.idiomasHTML ? `<div style="margin-bottom:16px"><div style="font-size:10px;font-weight:500;color:${c};text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">Idiomas</div><ul style="padding-left:12px">${d.idiomasHTML}</ul></div>` : ''}
        </div>
      </div>
    </div>`;
  }
  else if (state.template === 'minimalista') {
    html = `<div style="font-family:'Helvetica Neue',Arial,sans-serif;padding:32px 36px;background:#fff">
      <div style="border-bottom:2px solid #222;padding-bottom:12px;margin-bottom:20px">
        <div style="font-size:24px;font-weight:bold;color:#111;letter-spacing:-.5px">${d.nome}</div>
        <div style="font-size:13px;color:#555;margin-top:2px">${d.cargo}</div>
        <div style="margin-top:8px;color:#777;font-size:10px">${contactRow}</div>
      </div>
      ${d.resumo ? `<p style="font-size:11px;color:#555;line-height:1.8;margin-bottom:20px">${d.resumo}</p>` : ''}
      ${d.expHTML ? `<div style="margin-bottom:20px"><div style="font-size:11px;font-weight:bold;text-transform:uppercase;letter-spacing:2px;margin-bottom:10px;color:#111">Experiência</div>${d.expHTML}</div>` : ''}
      ${d.eduHTML ? `<div style="margin-bottom:20px"><div style="font-size:11px;font-weight:bold;text-transform:uppercase;letter-spacing:2px;margin-bottom:10px;color:#111">Formação</div>${d.eduHTML}</div>` : ''}
      ${d.skillsHTML ? `<div style="margin-bottom:16px"><div style="font-size:11px;font-weight:bold;text-transform:uppercase;letter-spacing:2px;margin-bottom:8px;color:#111">Habilidades</div><div>${d.skillsHTML}</div></div>` : ''}
      ${d.idiomasHTML ? `<div style="margin-bottom:16px"><div style="font-size:11px;font-weight:bold;text-transform:uppercase;letter-spacing:2px;margin-bottom:8px;color:#111">Idiomas</div><ul style="padding-left:16px">${d.idiomasHTML}</ul></div>` : ''}
      ${d.certHTML ? `<div style="margin-bottom:16px"><div style="font-size:11px;font-weight:bold;text-transform:uppercase;letter-spacing:2px;margin-bottom:8px;color:#111">Certificados</div>${d.certHTML}</div>` : ''}
      ${d.projHTML ? `<div style="margin-bottom:16px"><div style="font-size:11px;font-weight:bold;text-transform:uppercase;letter-spacing:2px;margin-bottom:8px;color:#111">Projetos</div>${d.projHTML}</div>` : ''}
    </div>`;
  } else {
    html = `<div style="font-family:Arial,sans-serif;background:#fff">
      <div style="background:linear-gradient(135deg,${c},#D4537E);padding:24px 28px;color:#fff;display:flex;gap:16px;align-items:center">
        <div style="width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:bold;flex-shrink:0">${d.nome.charAt(0)}</div>
        <div><div style="font-size:20px;font-weight:bold">${d.nome}</div><div style="font-size:11px;opacity:.85;margin-top:2px">${d.cargo}</div><div style="margin-top:6px">${contactRow.replace(/font-size:10px/g, 'font-size:10px;color:#fff;opacity:.8')}</div></div>
      </div>
      <div style="display:flex">
        <div style="width:34%;background:${cl};padding:20px 16px">
          ${d.skillsHTML ? `<div style="margin-bottom:16px"><div style="font-size:10px;font-weight:bold;color:${c};text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">Habilidades</div>${d.skillsHTML}</div>` : ''}
          ${d.idiomasHTML ? `<div style="margin-bottom:16px"><div style="font-size:10px;font-weight:bold;color:${c};text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">Idiomas</div><ul style="padding-left:12px">${d.idiomasHTML}</ul></div>` : ''}
          ${d.certHTML ? `<div style="margin-bottom:16px"><div style="font-size:10px;font-weight:bold;color:${c};text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">Certificados</div>${d.certHTML}</div>` : ''}
        </div>
        <div style="flex:1;padding:20px 20px">
          ${d.resumo ? `<p style="font-size:11px;color:#555;line-height:1.7;margin-bottom:16px;padding-bottom:10px;border-bottom:1px solid ${cl}">${d.resumo}</p>` : ''}
          ${d.expHTML ? d.sec('experiencia', d.expHTML, 'Experiência Profissional', '') : ''}
          ${d.eduHTML ? d.sec('formacao', d.eduHTML, 'Formação Académica', '') : ''}
          ${d.projHTML ? d.sec('projetos', d.projHTML, 'Projetos', '') : ''}
        </div>
      </div>
    </div>`;
  }

  document.getElementById('cv-output').innerHTML = html;
}

renderCV();
