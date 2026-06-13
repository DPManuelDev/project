
function toggleSection(name) {
    state.sections[name] = !state.sections[name];
    const sw = document.getElementById('sw-' + name);
    sw.classList.toggle('on', state.sections[name]);
    const form = document.getElementById('form-' + name);
    if (form) form.style.display = state.sections[name] ? '' : 'none';
    renderCV();
}

function buildSections() {
    const s = state.sections;
    const c = state.color; const cl = state.colorLight;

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

