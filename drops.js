// Daily drops: one or more new effects a day (see CHANGELOG.md).
// Each entry needs `added:'YYYY-MM-DD'`; it shows the New badge for 7 days, then becomes a normal effect.
// Put the effect in an existing category (cat) so people find it where they expect.
(function(){
const DROPS=[
];
const now=Date.now();
for(const e of DROPS){ if(now-Date.parse(e.added)<7*864e5) e.isNew=1; window.EFFECTS.push(e); }
})();
