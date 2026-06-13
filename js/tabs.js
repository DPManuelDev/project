function switchTab(name) {
    document.querySelectorAll('.step-tab').forEach((t, i) => {
        const tabs = ['modelo', 'secoes', 'dados'];
        t.classList.toggle('active', tabs[i] === name);
    });
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.getElementById('tab-' + name).classList.add('active');
}