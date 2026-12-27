// Compila index.src.html (JSX leggibile) in index.html (JS pronto e minificato, niente Babel nel browser).
// Uso: npm i --no-save @babel/standalone@7.23.2 terser@5.31.0 && node scripts/build.js
const fs=require("fs"), path=require("path"), Babel=require("@babel/standalone"), {minify}=require("terser");
const R=path.join(__dirname,"..");
(async()=>{
  const full=fs.readFileSync(path.join(R,"index.src.html"),"utf8");
  const m=/<script type="text\/babel">([\s\S]*?)<\/script>/.exec(full);
  const out=Babel.transform(m[1],{presets:[["react",{runtime:"classic"}]],compact:false,comments:false}).code;
  const js=(await minify(out,{ecma:2020,compress:{passes:2},mangle:true,format:{comments:false}})).code;
  if(js.toLowerCase().includes("</script")) throw new Error("</script nel codice compilato");
  let page=full.slice(0,m.index)+"<script>"+js+"</script>"+full.slice(m.index+m[0].length);
  page=page.replace(/\s*<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/babel-standalone\/[^"]+"><\/script>/,"");
  page=page.replace("<!-- GalleggiApp v","<!-- Versione compilata: il sorgente leggibile è index.src.html · GalleggiApp v");
  fs.writeFileSync(path.join(R,"index.html"),page);
  console.log("index.html",Math.round(page.length/1024),"KB");
})().catch(e=>{console.error(e);process.exit(1);});
