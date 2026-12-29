/* Records the phrases of ../ph.json ({"miss":[...]}) in the Fable voice into out/<hash>.m4a, then copy them to year3-audio and build.
   Needs: npm i kokoro-js@1.2.1; models/onnx-community/Kokoro-82M-v1.0-ONNX (config, tokenizer, onnx/model.onnx from Hugging Face); macOS afconvert.
   Run two at a time: node rec.mjs 0 2 & node rec.mjs 1 2 */
import {KokoroTTS} from 'kokoro-js';import {env} from '@huggingface/transformers';import fs from 'fs';import {execFileSync} from 'child_process';
env.localModelPath=process.cwd()+'/models/';env.allowRemoteModels=false;
const [,,part,of]=process.argv,l=JSON.parse(fs.readFileSync('../ph.json')).miss.filter((x,i)=>i%of==part);
const O=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],T=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const W=n=>n<20?O[n]:n<100?T[n/10|0]+(n%10?'-'+O[n%10]:''):O[n/100|0]+' hundred'+(n%100?' and '+W(n%100):'');
const hashOf=s=>{let h=5381,g=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h=(h*33^c)>>>0;g=(g*31+c)>>>0}return ('000000'+(h%2176782336).toString(36)).slice(-6)+('00'+(g%1296).toString(36)).slice(-2)};
const tts=await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'fp32',device:'cpu'});
for(const p of l){const f=hashOf(p);if(fs.existsSync('out/'+f+'.m4a'))continue;
 let s=p.replace(/\d+/g,n=>W(+n));if(!/[.?!]$/.test(s))s+='.';s=s[0].toUpperCase()+s.slice(1);
 let a=(await tts.generate(s,{voice:'bm_fable',speed:s.split(' ').length<=3?.82:.88})).audio,i=0,j=a.length-1;while(i<j&&Math.abs(a[i])<.01)i++;while(j>i&&Math.abs(a[j])<.01)j--;
 a=a.slice(Math.max(0,i-1200),Math.min(a.length,j+3600));let q=0,n=0;for(const v of a)if(Math.abs(v)>.02){q+=v*v;n++}const k=.11/Math.sqrt(q/n);
 const b=Buffer.alloc(44+a.length*2);b.write('RIFF',0);b.writeUInt32LE(36+a.length*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(24000,24);b.writeUInt32LE(48000,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(a.length*2,40);
 a.forEach((v,x)=>b.writeInt16LE(Math.round(Math.max(-.97,Math.min(.97,v*k))*32767),44+x*2));
 fs.writeFileSync('wav/'+f+'.wav',b);execFileSync('afconvert',['-f','m4af','-d','aac','-b','32000','wav/'+f+'.wav','out/'+f+'.m4a']);fs.unlinkSync('wav/'+f+'.wav')}
console.log('done',part,l.length);
