const assert = require("node:assert/strict");
const source = require("node:fs").readFileSync(require("node:path").join(__dirname,"../src/App.jsx"),"utf8");
const fragment = source.slice(source.indexOf("function resolveWalletAddress("),source.indexOf("// Search helper:",source.indexOf("async function api(")));
const API_BASE = "https://api.example";
const localStorage = {getItem:()=>null};
const calls = [];
let status = 200;
const fetch = async (url, options) => {
  calls.push({url,options});
  return {ok:status===200,status,text:async()=>"{}"};
};
const {api,register} = eval("(()=>{"+fragment+"\nreturn {api,register:p=>{sessionTokenProvider=p}}})()");
(async()=>{
  const wallet="0x"+"a".repeat(40);
  register(async()=>"fresh");
  for (const path of ["/api/grid/orders","/api/nkr/state","/api/nexus/trading/session-status","/api/rotation-sessions","/api/nexus/shadow/executor"]) {
    await api(path,{wallet});
    assert.equal(calls.at(-1).options.headers.Authorization,"Bearer fresh");
    assert.equal(calls.at(-1).options.headers["X-Wallet-Address"],wallet);
  }
  await api("/api/nkr/control",{wallet,token:"signed",method:"POST",body:{action:"PAUSE"}});
  assert.equal(calls.at(-1).options.headers.Authorization,"Bearer signed");
  await api("/api/grid/init",{wallet,token:"eyJold.eyJold.sig"});
  assert.equal(calls.at(-1).options.headers.Authorization,"Bearer fresh");
  await api("/api/build-info",{wallet});
  assert.equal(calls.at(-1).options.headers.Authorization,undefined);
  const before=calls.length;
  status=401;
  await assert.rejects(api("/api/nexus/trading/control",{wallet,method:"POST"}));
  assert.equal(calls.length,before+1);
  register(async()=>"");
  await assert.rejects(api("/api/grid/stop",{wallet,method:"POST"}));
  assert.equal(calls.length,before+1);
  console.log("Session client checks passed");
})().catch(e=>{console.error(e);process.exitCode=1});