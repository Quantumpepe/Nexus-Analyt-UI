const assert=require('node:assert/strict');
const window={location:{href:'https://ui.example/'}}, API_BASE='https://api.example',footerWallet='0xabc';
let calls=0, fail=false;
const _getCapitalAuditPrivyToken=async()=>{if(fail)throw Error('expired');return 'fresh'};
const fetch=async(url,opts)=>{calls++;return opts};
const source=require('node:fs').readFileSync(require('node:path').join(__dirname,'../src/App.jsx'),'utf8');
const fragment=source.split('  const fetchVerifiedSystem = ')[1].split(/\r?\n  };/)[0]+'\n}';
const fetchVerifiedSystem=eval('('+fragment+')');
(async()=>{
const r=await fetchVerifiedSystem(API_BASE+'/api/test',{headers:{Authorization:'old','Content-Type':'application/json'},method:'POST',body:'{}'});
assert.equal(r.headers.get('Authorization'),'Bearer fresh');
assert.equal(r.headers.get('X-Wallet-Address'),footerWallet);
assert.equal(r.headers.get('Content-Type'),'application/json');
assert.equal(r.redirect,'error');
assert.equal(r.method,'POST');
assert.equal(r.body,'{}');
await assert.rejects(fetchVerifiedSystem('https://evil.example/api/test'));
await assert.rejects(fetchVerifiedSystem(API_BASE+'/elsewhere'));
fail=true;
await assert.rejects(fetchVerifiedSystem(API_BASE+'/api/test'));
assert.equal(calls,1);
console.log('10 passed')
})()