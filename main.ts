a=require('fs'),i='/input/',f=a.readdirSync(i)[0]
a.writeFileSync('/output/'+f.slice(0,-2)+'out',(a.readFileSync(i+f)+'').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
