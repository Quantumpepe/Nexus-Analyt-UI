const assert=require("node:assert/strict");
const source = require("node:fs").readFileSync(require("node:path").join(__dirname,"../src/App.jsx"),"utf8");
const match=eval("(()=>{"+source.slice(source.indexOf("function historyNumber("),source.indexOf("function EngineEventHistory("))+"return historyMatches})()");
for(const [ev,filter,want] of [
[{status:"ENTRY"},"OPEN",true],[{eventType:"EXIT"},"CLOSED",true],[{status:"SESSION_FINALIZED"},"CLOSED",true],
[{status:"FILLED",side:"BUY"},"OPEN",true],[{status:"FILLED",side:"BUY"},"CLOSED",false],
[{status:"INACTIVE"},"OPEN",false],[{status:"EXIT",receiptStatus:"FAILED"},"ERROR",true],
[{status:"EXIT",operationStatus:"FAILED"},"CLOSED",false],[{net_usd:-1},"LOSS",true],
[{netUsd:0,profitUsd:8},"PROFIT",false],[{net_profit_usd:1},"PROFIT",true],
[{tx_hash:"0x"+"a".repeat(64)},"ONCHAIN",true],[{},"LOSS",false],[{},"ALL",true]
]) assert.equal(match(ev,filter),want);
console.log("14 history filters passed");