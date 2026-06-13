function renderCV() {
    const d = buildSections();
    const c = d.c; const cl = d.cl;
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
    } else if (state.template === 'moderno') {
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
    } else if (state.template === 'minimalista') {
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