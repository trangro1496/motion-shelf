// Vibe-code fixes: common mistakes in AI-built ("vibe-coded") sites, shown as Vibe-coded (left) vs Fixed (right).
// Same card frame as the UX laws (uxlaws.js), with its own labels.
window.VCF=window.VCF||((id,name,note,before,after,css,js)=>{const e=UXL(id,name,note,before,after,css,js);e.cat='Vibe-code fixes';
e.html=e.html.replace('<em>Before</em>','<em>Vibe-coded</em>').replace('<em>After</em>','<em>Fixed</em>');return e});
