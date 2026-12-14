const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const wait = ms => new Promise(r => setTimeout(r, ms));
const server = spawn('npm', ['start'], { stdio: 'inherit', env:process.env });
(async () => {
 try {
  let ready=false;
  for(let i=0;i<60;i++){try{const r=await fetch('http://127.0.0.1:8080/api/todos');if(r.ok){ready=true;break;}}catch{} await wait(1000);}
  assert.ok(ready,'Todo server did not start');
  for(const title of ['', '   ', 1, null]){const r=await fetch('http://127.0.0.1:8080/api/todo',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title})});assert.equal(r.status,400);}
  const r=await fetch('http://127.0.0.1:8080/api/todo',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title:'  CI example  '})}); assert.equal(r.status,201); assert.equal((await r.json()).todo.title,'CI example');
  const list=await(await fetch('http://127.0.0.1:8080/api/todos')).json(); assert.equal(list.count,1); assert.equal(list.todos[0].title,'CI example');
  console.log('PASS: Todo validation, creation, trimming and persistence');
 } finally {server.kill('SIGTERM');}
})().catch(()=>{console.error('Todo integration check failed');process.exitCode=1;});
