import{d as e,g as t,h as n,m as r,t as i}from"./index-IUpMi6m9.js";function a(a){let o=n.map(e=>{let t=e.featured?`/work/${e.slug}/`:`/work/#`+e.slug;return`- [${e.name}](${a}${t}): ${e.role}, ${e.dateLabel}. ${e.contribution}`}),s=t.map(e=>`- [${e.title}](${e.url??a+`/about/#publications`}): ${e.venue}, ${e.year}.`);return{profile:[`# Nick Portokallidis`,`> `+i,r.join(` · `),`## Portfolio`,[`- [Project index](${a}/work/)`,`- [Biography and education](${a}/about/)`,`- [Publications](${a}/about/#publications)`,`- [Contact](${a}/#contact)`,`- [GitHub](${e.github})`].join(`
`)].join(`

`),projects:`## Projects

`+o.join(`
`),publications:`## Publications

`+s.join(`
`)}}export{a as portfolioSections};