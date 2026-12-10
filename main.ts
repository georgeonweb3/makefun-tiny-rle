import f from"fs"
f.globSync("/inp*/*").map(x=>f.writeFileSync("/out"+x.slice(3,-3)+".out",`${f.readFileSync(x)}`.replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:"")))
