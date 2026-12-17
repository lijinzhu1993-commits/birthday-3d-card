import{C as Ie,V as G,M as xt,T as wt,Q as he,S as ce,a as A,R as ze,P as Ue,b as et,c as bt,O as Ge,B as At,F as de,d as ot,U as Nt,W as Bt,H as kt,N as Oe,e as Te,f as E,A as dt,g as Lt,h as Ne,i as He,j as We,L as je,k as Ve,l as Ye,m as Pe,n as Ze,o as Ke,p as Xe,q as $e,r as Qe,G as Qt,s as qe,t as Je,u as $,v as Ot,w as ue,D as Kt,x as ti,y as ei,z as ii,E as si,I as oi,J as ai}from"./three.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const r of n.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(i){if(i.ep)return;i.ep=!0;const n=e(i);fetch(i.href,n)}})();const Jt=["champagne","sakura","aurora","velvet"],qt={champagne:{id:"champagne",nameZh:"香槟流金",nameEn:"Champagne Gold",subtitleZh:"暖金星尘与奶油香槟",subtitleEn:"Warm Gold & Cream Champagne",swatch:["#d97706","#fde68a"],bgTop:"#06040a",bgMid:"#100a14",bgBottom:"#1b111d",bgRadial:"rgba(217, 155, 67, 0.24)",cakeTier1:"#8c4f14",cakeTier2:"#c27828",cakeTier3:"#df9d49",frostingTip:"#fde68a",ribbonPrimary:"#fef08a",ribbonSecondary:"#f59e0b",sprinkleA:"#fffbeb",sprinkleB:"#fb7185",candleBody:"#fde68a",flameCore:"#fffef2",flameGlow:"#fb923c",groundRing:"#eab308",confetti:"#fef3c7",uiAccent:"#f3cf8a",uiAccentBright:"#ffe7b3",uiBorder:"rgba(243, 207, 138, 0.35)",uiBorderSoft:"rgba(243, 207, 138, 0.16)",uiCardBg:"rgba(16, 11, 18, 0.56)",uiGlow:"rgba(243, 207, 138, 0.28)"},sakura:{id:"sakura",nameZh:"星云蜜桃",nameEn:"Sakura Peach",subtitleZh:"樱粉蜜桃与梦幻紫微光",subtitleEn:"Sakura Blush & Peach Nebula",swatch:["#db2777","#fbcfe8"],bgTop:"#07030d",bgMid:"#12061c",bgBottom:"#1d0a29",bgRadial:"rgba(214, 82, 152, 0.24)",cakeTier1:"#6b1950",cakeTier2:"#b33074",cakeTier3:"#de6296",frostingTip:"#fbcfe8",ribbonPrimary:"#ffe4ec",ribbonSecondary:"#c084fc",sprinkleA:"#fff1f5",sprinkleB:"#fcd34d",candleBody:"#fbcfe8",flameCore:"#fffdf2",flameGlow:"#fb923c",groundRing:"#e879f9",confetti:"#fce7f3",uiAccent:"#f5bfd4",uiAccentBright:"#ffe0ec",uiBorder:"rgba(245, 191, 212, 0.35)",uiBorderSoft:"rgba(245, 191, 212, 0.16)",uiCardBg:"rgba(18, 9, 26, 0.56)",uiGlow:"rgba(244, 114, 182, 0.28)"},aurora:{id:"aurora",nameZh:"极光星蓝",nameEn:"Aurora Starlight",subtitleZh:"星夜晴蓝与冰晶星芒",subtitleEn:"Celestial Blue & Crystal Glow",swatch:["#0284c7","#bae6fd"],bgTop:"#020611",bgMid:"#051124",bgBottom:"#091d38",bgRadial:"rgba(56, 165, 232, 0.24)",cakeTier1:"#0d3b6e",cakeTier2:"#1d6eb3",cakeTier3:"#3ba0dc",frostingTip:"#e0f2fe",ribbonPrimary:"#e0f2fe",ribbonSecondary:"#818cf8",sprinkleA:"#ffffff",sprinkleB:"#fde047",candleBody:"#bae6fd",flameCore:"#fffef2",flameGlow:"#fbbf24",groundRing:"#38bdf8",confetti:"#e0f2fe",uiAccent:"#bae6fd",uiAccentBright:"#e0f2fe",uiBorder:"rgba(186, 230, 253, 0.35)",uiBorderSoft:"rgba(186, 230, 253, 0.16)",uiCardBg:"rgba(7, 16, 30, 0.56)",uiGlow:"rgba(125, 211, 252, 0.28)"},velvet:{id:"velvet",nameZh:"复古莓红",nameEn:"Velvet Berry",subtitleZh:"红丝绒莓果与璀璨暖金",subtitleEn:"Red Velvet & Golden Sparkle",swatch:["#e11d48","#fcd34d"],bgTop:"#0a0306",bgMid:"#16060b",bgBottom:"#230911",bgRadial:"rgba(196, 36, 72, 0.24)",cakeTier1:"#691025",cakeTier2:"#b31c3f",cakeTier3:"#dc4668",frostingTip:"#fde68a",ribbonPrimary:"#fde68a",ribbonSecondary:"#f59e0b",sprinkleA:"#fef3c7",sprinkleB:"#fda4af",candleBody:"#fde68a",flameCore:"#fffbeb",flameGlow:"#f59e0b",groundRing:"#f59e0b",confetti:"#ffe4e6",uiAccent:"#fcd34d",uiAccentBright:"#fef08a",uiBorder:"rgba(252, 211, 77, 0.35)",uiBorderSoft:"rgba(252, 211, 77, 0.16)",uiCardBg:"rgba(22, 8, 12, 0.56)",uiGlow:"rgba(251, 191, 36, 0.28)"}};function Ht(a){return qt[a]||qt.champagne}const j={lang:"zh",to:"亲爱的朋友",message:`愿这一岁的每一天，都像今夜点亮的星尘与烛光一样闪闪发亮。

祝你生日快乐，自由且热烈，岁岁常欢愉，万事皆胜意！`,from:"想念你的朋友",date:"Happy Birthday",theme:"champagne",song:0,photo:""},lt={lang:"en",to:"Dear Friend",message:`May every day of your new chapter shine as brightly as tonight's stardust and candlelight.

Wishing you the happiest of birthdays - stay free, radiant, and endlessly blessed!`,from:"Your Friend",date:"Happy Birthday",theme:"champagne",song:0,photo:""},pe={zh:{eyebrow:"BIRTHDAY STARDUST WISH",preludeToPrefix:"To",preludeHint:"轻触点亮你的生日烛光",candleWishHint:"轻点蛋糕顶部烛火许下生日心愿",openEnvelope:"拆阅生日信笺",cardCrest:"HAPPY BIRTHDAY",salutationTo:"To",fromPrefix:"From",collapseCard:"收起信笺，欣赏生日蛋糕",createOwnCard:"定制同款生日卡",viewPhotoAlt:"生日纪念照片"},en:{eyebrow:"BIRTHDAY STARDUST WISH",preludeToPrefix:"To",preludeHint:"Tap to Light Your Birthday Candle",candleWishHint:"Tap the top candle flame to make a wish",openEnvelope:"Open Birthday Card",cardCrest:"HAPPY BIRTHDAY",salutationTo:"To",fromPrefix:"From",collapseCard:"Close Card & View Cake",createOwnCard:"Create Your Own",viewPhotoAlt:"Birthday Memory Photo"}},me={zh:[{label:"挚友走心",message:`很庆幸在岁月的旅途里，今年依然有你并肩同行。
那些一起笑过、分享过的滚烫瞬间，都是生活赠予我的珍贵礼物。

在这座只为你点亮的星尘蛋糕前，祝你生日快乐，眼里永远有光，脚下永远有风，所愿皆成真！`},{label:"温柔治愈",message:`愿这一岁的风对你格外温柔，
所有藏在心底悄悄许下的愿望，都在烛光摇曳的这一刻生根发芽。

不必追赶时间，按自己的节奏自在生长吧。生日快乐，愿你被这个世界深深偏爱与善待。`},{label:"幽默损友",message:`叮咚！恭喜你成功升级到人生新版本！
鉴于你过去一年表现过于优秀，特为你定制一座永不融化的星尘大蛋糕，热量为零，好运拉满。

祝你新的一岁暴富暴美、烦恼清零、吃嘛嘛香，继续带我一起快乐玩耍！`},{label:"浪漫星光",message:`我把夜空里散落的万千星尘收集起来，点亮这一支只属于你的生日烛火。

当你吹熄蜡烛、拆开这封信的瞬间，愿世间所有的浪漫与惊喜都向你奔赴而来。生日快乐，不止今夜，岁岁年年。`}],en:[{label:"Heartfelt",message:`I am so grateful that another year of life's journey still has your name written right beside mine.
Every laugh and late-night conversation we have shared is a gift I treasure deeply.

Under this stardust cake lit just for you, happy birthday - may your heart stay brave, luminous, and full of wonder!`},{label:"Warm Wish",message:`May the winds of this new year treat you with extraordinary gentleness,
and may every quiet wish you make by candlelight tonight blossom in its own sweet time.

Take life at your own pace and shine in your own way. Wishing you the warmest, happiest birthday!`},{label:"Fun Bestie",message:`Ding-dong! Congratulations on officially leveling up to your brand-new annual edition!
Since regular frosting cannot contain how awesome you are, I summoned a zero-calorie 3D stardust cake packed with pure luck.

Here is to bigger adventures, zero stress, endless treats, and another iconic year ahead. Happy Birthday!`},{label:"Poetic Starlight",message:`I gathered drifting stardust from the midnight sky to light a single golden candle just for you.

As you make your wish tonight, may every beauty, magic, and quiet joy in the universe find its way to your doorstep. Happy Birthday, tonight and always.`}]},Wt=new TextEncoder().encode("BDAY2026_STARDUST_WISH_KEY_v1"),Se=1,jt="bday_stardust_saved_cards_v1";function ni(a){const t=[];for(let o=0;o<a.length;o+=8192){const i=Math.min(o+8192,a.length);let n="";for(let r=o;r<i;r++)n+=String.fromCharCode(a[r]);t.push(n)}return btoa(t.join("")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function ri(a){const t=a.trim(),e=t.replace(/-/g,"+").replace(/_/g,"/")+"===".slice((t.length+3)%4),o=atob(e),i=new Uint8Array(o.length);for(let n=0;n<o.length;n++)i[n]=o.charCodeAt(n);return i}function li(a={}){const t=a.lang==="en"?"en":"zh",e=t==="en"?lt:j;let o=typeof a.to=="string"?a.to.trim():"";o?t==="en"&&o===j.to&&(o=lt.to):o=e.to;let i=typeof a.message=="string"?a.message.trim():"";i?t==="en"&&i===j.message&&(i=lt.message):i=e.message;let n=typeof a.from=="string"?a.from.trim():e.from;t==="en"&&n===j.from&&(n=lt.from);const r=typeof a.date=="string"?a.date.trim():e.date,l=Math.max(0,Jt.indexOf(a.theme||"champagne")),m=Number.isInteger(a.song)?Math.max(0,Math.min(2,a.song)):0,u=typeof a.photo=="string"?a.photo.trim():"",b=[t,o,i,n,r,l,m,u],d=new TextEncoder().encode(JSON.stringify(b)),f=new Uint8Array(d.length+1);f[0]=Se;let v=90;for(let _=0;_<d.length;_++){const R=Wt[_%Wt.length],h=(d[_]^R^v)&255;f[_+1]=h,v=h+R+_&255}return`g=${ni(f)}`}function Ee(a){if(!a)return{...j,isCustom:!1};const t=a.startsWith("#")?a.slice(1):a,o=new URLSearchParams(t).get("g");if(!o)return{...j,isCustom:!1};try{const i=ri(o);if(i.length<2||i[0]!==Se)return{...j,isCustom:!1};const n=new Uint8Array(i.length-1);let r=90;for(let B=0;B<n.length;B++){const O=Wt[B%Wt.length],F=i[B+1];n[B]=(F^O^r)&255,r=F+O+B&255}const l=JSON.parse(new TextDecoder().decode(n));if(!Array.isArray(l))return{...j,isCustom:!1};const[m,u,b,d,f,v,_,R]=l,h=m==="en"?"en":"zh",D=h==="en"?lt:j;let L=typeof u=="string"&&u.trim()?u.trim():D.to;h==="en"&&L===j.to&&(L=lt.to);let W=typeof b=="string"&&b.trim()?b:D.message;return h==="en"&&W.trim()===j.message&&(W=lt.message),{lang:h,to:L,message:W,from:typeof d=="string"?d.trim():D.from,date:typeof f=="string"?f.trim():D.date,theme:Jt[v]||"champagne",song:Number.isInteger(_)?Math.max(0,Math.min(2,_)):0,photo:typeof R=="string"?R.trim():"",isCustom:!0}}catch{return{...j,isCustom:!1}}}function fe(a){const t=typeof window<"u"&&window.location?window.location.href:"http://127.0.0.1:5174/",e=new URL(t);return e.search="",e.hash=li(a),e.toString()}function hi(){if(typeof window>"u"||!window.location)return!1;const a=new URLSearchParams(window.location.search);return a.get("edit")==="1"||a.get("make")==="1"}async function ci(a,t=260,e=.62){if(!a)throw new Error("No image file provided");const i=await new Promise((W,B)=>{const O=new Image;let F="";const ht=()=>{F&&(URL.revokeObjectURL(F),F="")};if(O.onload=()=>{ht(),W(O)},O.onerror=()=>{ht();const Y=new FileReader;Y.onload=()=>{const at=new Image;at.onload=()=>W(at),at.onerror=()=>B(new Error("Failed to decode image file")),at.src=String(Y.result||"")},Y.onerror=()=>B(new Error("Failed to read image file")),Y.readAsDataURL(a)},typeof URL<"u"&&typeof URL.createObjectURL=="function")F=URL.createObjectURL(a),O.src=F;else{const Y=new FileReader;Y.onload=()=>{O.src=String(Y.result||"")},Y.onerror=()=>B(new Error("Failed to read image file")),Y.readAsDataURL(a)}}),n=i.naturalWidth||i.width,r=i.naturalHeight||i.height;if(!n||!r)throw new Error("Invalid image dimensions");let l=0,m=0,u=n,b=r;const d=2.1;u/b>d?(u=Math.round(b*d),l=Math.round((n-u)*.5)):b/u>d&&(b=Math.round(u*d),m=Math.round((r-b)*.5));const f=Math.min(1,t/Math.max(u,b)),v=Math.max(1,Math.round(u*f)),_=Math.max(1,Math.round(b*f)),R=document.createElement("canvas");R.width=v,R.height=_;const h=R.getContext("2d");if(!h)throw new Error("Canvas 2D context unavailable");h.fillStyle="#140f18",h.fillRect(0,0,v,_),h.imageSmoothingEnabled=!0,"imageSmoothingQuality"in h&&(h.imageSmoothingQuality="high"),h.drawImage(i,l,m,u,b,0,0,v,_);const D=W=>{let B=R.toDataURL("image/webp",W);return(!B||!B.startsWith("data:image/webp"))&&(B=R.toDataURL("image/jpeg",W)),B};let L=D(e);return L.length>24e3&&e>.46&&(L=D(Math.max(.45,e-.14))),L}function te(){try{const a=localStorage.getItem(jt);if(!a)return[];const t=JSON.parse(a);return Array.isArray(t)?t:[]}catch{return[]}}function di(a,t){try{const e=te(),o=a.lang==="en"?"en":"zh",i={id:`${Date.now()}_${Math.random().toString(36).slice(2,6)}`,lang:o,to:a.to,from:a.from,date:a.date,message:a.message,theme:a.theme,song:a.song,photo:a.photo||"",url:t,createdAt:new Date().toLocaleString(o==="en"?"en-US":"zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})},n=e.filter(l=>!(l.to===i.to&&l.message===i.message&&l.theme===i.theme&&l.lang===i.lang&&(l.photo||"")===i.photo)),r=[i,...n].slice(0,25);try{return localStorage.setItem(jt,JSON.stringify(r)),r}catch{const l=r.slice(0,8);return localStorage.setItem(jt,JSON.stringify(l)),l}}catch{return[]}}function ui(a){try{const t=te().filter(e=>e.id!==a);return localStorage.setItem(jt,JSON.stringify(t)),t}catch{return[]}}const pi=[{id:0,nameZh:"生日快乐歌",nameEn:"Happy Birthday",subtitleZh:"经典水晶八音盒",subtitleEn:"Classic Crystal Music Box"},{id:1,nameZh:"星光生日华尔兹",nameEn:"Birthday Waltz",subtitleZh:"轻快灵动八音盒",subtitleEn:"Joyful Music Box Waltz"},{id:2,nameZh:"冬夜许愿曲",nameEn:"Starlight Wish",subtitleZh:"温柔静谧八音盒",subtitleEn:"Gentle Wish Lullaby"}],s={G3:55,A3:57,Bb3:58,C4:60,D4:62,E4:64,F4:65,G4:67,A4:69,Bb4:70,B4:71,C5:72,D5:74,Eb5:75,E5:76,F5:77,Fs5:78,G5:79,A5:81,Bb5:82,B5:83,C6:84,D6:86,E6:88,F6:89,G6:91,A6:93,C7:96};function mi(a){return 440*Math.pow(2,(a-69)/12)}function fi(){const a=[],t=(i,n,r=.88,l=2.1)=>{a.push([i,n,r,l])},e=(i,n,r=.3,l=1.65)=>{a.push([i,n,r,l])},o=(i,n)=>{t(i+0,s.C5,.78,1.4),t(i+.68,s.C5,.72,1.2),t(i+1,s.D5,.88,2),t(i+2,s.C5,.82,1.9),t(i+3,s.F5,.9,2.1),e(i+1,s.F4,.34),e(i+2,s.A4,.26),e(i+3,s.C5,.26),n&&e(i+1,s.A5,.2,1.8),t(i+4,s.E5,.88,2.5),t(i+6,s.C5,.78,1.4),t(i+6.68,s.C5,.72,1.2),e(i+4,s.C4,.33),e(i+5,s.G4,.26),e(i+6,s.Bb4,.26),t(i+7,s.D5,.88,2),t(i+8,s.C5,.82,1.9),t(i+9,s.G5,.92,2.2),e(i+7,s.C4,.33),e(i+8,s.Bb4,.26),e(i+9,s.E4,.26),n&&e(i+9,s.Bb5,.22,1.8),t(i+10,s.F5,.9,2.5),t(i+12,s.C5,.8,1.4),t(i+12.68,s.C5,.74,1.2),e(i+10,s.F4,.34),e(i+11,s.A4,.26),e(i+12,s.F4,.24),t(i+13,s.C6,.95,2.3),t(i+14,s.A5,.88,2),t(i+15,s.F5,.86,2),e(i+13,s.F4,.35),e(i+14,s.C5,.27),e(i+15,s.Eb5,.28),n&&e(i+13,s.F6,.22,2),t(i+16,s.E5,.88,2),t(i+17,s.D5,.88,2.3),t(i+18.12,s.Bb5,.82,1.4),t(i+18.72,s.Bb5,.76,1.2),e(i+16,s.Bb3,.34),e(i+16,s.Bb4,.24),e(i+17,s.F4,.27),e(i+18,s.D4,.24),t(i+19,s.A5,.92,2.1),t(i+20,s.F5,.85,2),t(i+21,s.G5,.88,2.1),e(i+19,s.C4,.34),e(i+19,s.C5,.24),e(i+20,s.A4,.27),e(i+21,s.E4,.26),e(i+21,s.Bb4,.26),t(i+22,s.F5,.94,2.8),e(i+22,s.F4,.35),e(i+23,s.A4,.28),e(i+24,s.C5,.28),e(i+25,s.A5,.42,2),e(i+25.65,s.C6,.45,2.1),e(i+26.25,n?s.F6:s.F5,.48,2.3)};return o(0,!1),o(27,!0),a.sort((i,n)=>i[0]-n[0]),{bpm:94,totalBeats:54,events:a}}function gi(){const a=[],t=(o,i,n,r=.86,l=1.85)=>{a.push([o*3+i,n,r,l])},e=(o,i,n,r)=>{a.push([o*3+0,i,.34,1.7]),a.push([o*3+1,n,.25,1.35]),a.push([o*3+2,r,.25,1.35])};return t(0,0,s.D5,.84),t(0,1,s.G5,.88),t(0,2,s.A5,.84),e(0,s.G4,s.B4,s.D5),t(1,0,s.B5,.92,2.2),t(1,2,s.D6,.88),e(1,s.G4,s.B4,s.D5),t(2,0,s.C6,.9),t(2,1,s.B5,.84),t(2,2,s.A5,.82),e(2,s.C4,s.G4,s.E5),t(3,0,s.G5,.88,2.3),t(3,2,s.E5,.78),e(3,s.G4,s.B4,s.D5),t(4,0,s.Fs5,.86),t(4,1,s.G5,.84),t(4,2,s.A5,.88),e(4,s.D4,s.A4,s.C5),t(5,0,s.D5,.84,2.1),t(5,2,s.Fs5,.82),e(5,s.D4,s.A4,s.C5),t(6,0,s.A5,.9),t(6,1,s.G5,.85),t(6,2,s.Fs5,.82),e(6,s.G4,s.B4,s.D5),t(7,0,s.G5,.9,2.4),e(7,s.G4,s.D5,s.B4),t(8,0,s.B5,.9),t(8,1,s.C6,.86),t(8,2,s.D6,.92),e(8,s.G4,s.D5,s.G5),t(9,0,s.E6,.94,2.1),t(9,2,s.D6,.86),e(9,s.C4,s.G4,s.E5),t(10,0,s.C6,.9),t(10,1,s.B5,.85),t(10,2,s.A5,.84),e(10,s.A4,s.E5,s.C5),t(11,0,s.B5,.9,2.2),t(11,2,s.G5,.8),e(11,s.D4,s.A4,s.Fs5),t(12,0,s.D5,.84),t(12,1,s.G5,.88),t(12,2,s.B5,.9),e(12,s.G4,s.B4,s.D5),t(13,0,s.D6,.94,2.1),t(13,2,s.C6,.86),e(13,s.C4,s.G4,s.E5),t(14,0,s.B5,.9),t(14,1,s.A5,.86),t(14,2,s.Fs5,.84),e(14,s.D4,s.A4,s.C5),t(15,0,s.G5,.94,2.6),t(15,2,s.G6,.48,2),e(15,s.G4,s.B4,s.D5),a.sort((o,i)=>o[0]-i[0]),{bpm:126,totalBeats:48,events:a}}function bi(){const a=[],t=(o,i,n,r=.84,l=2.5)=>{a.push([o*3+i,n,r,l])},e=(o,i,n,r)=>{a.push([o*3+0,i,.32,2.1]),a.push([o*3+1,n,.25,1.9]),a.push([o*3+2,r,.25,1.9])};return t(0,0,s.E5,.84),t(0,1.5,s.G5,.78),t(0,2,s.C6,.9),e(0,s.C4,s.G4,s.B4),t(1,0,s.B5,.86,2.6),t(1,2,s.G5,.76),e(1,s.A3,s.E4,s.C5),t(2,0,s.A5,.88),t(2,1.5,s.G5,.78),t(2,2,s.E5,.82),e(2,s.F4,s.A4,s.C5),t(3,0,s.D5,.85,2.7),e(3,s.G3,s.D4,s.B4),t(4,0,s.E5,.84),t(4,1.5,s.G5,.8),t(4,2,s.E6,.92),e(4,s.C4,s.G4,s.B4),t(5,0,s.D6,.88),t(5,1.5,s.C6,.82),t(5,2,s.A5,.84),e(5,s.A3,s.E4,s.C5),t(6,0,s.G5,.88),t(6,2,s.A5,.8),e(6,s.F4,s.C5,s.E5),t(7,0,s.G5,.86,2.8),e(7,s.G3,s.D4,s.B4),t(8,0,s.A5,.88),t(8,2,s.B5,.84),e(8,s.F4,s.A4,s.C5),t(9,0,s.C6,.92),t(9,2,s.G5,.82),e(9,s.E4,s.G4,s.B4),t(10,0,s.A5,.88),t(10,1.5,s.G5,.78),t(10,2,s.F5,.8),e(10,s.D4,s.A4,s.C5),t(11,0,s.E5,.84),t(11,2,s.D5,.8),e(11,s.G3,s.D4,s.B4),t(12,0,s.E5,.85),t(12,1.5,s.G5,.8),t(12,2,s.C6,.9),e(12,s.C4,s.G4,s.B4),t(13,0,s.B5,.86),t(13,1.5,s.A5,.8),t(13,2,s.G5,.82),e(13,s.F4,s.A4,s.C5),t(14,0,s.E5,.86),t(14,2,s.D5,.82),e(14,s.G3,s.D4,s.A4),t(15,0,s.C5,.92,3),t(15,1.5,s.G5,.42,2.4),t(15,2.25,s.C6,.46,2.6),e(15,s.C4,s.G4,s.E5),a.sort((o,i)=>o[0]-i[0]),{bpm:84,totalBeats:48,events:a}}const vi=[fi,gi,bi];class yi{constructor(){this.ctx=null,this.masterGain=null,this.dryGain=null,this.wetGain=null,this.convolver=null,this.scores=vi.map(t=>t()),this.songIndex=0,this.isPlaying=!1,this.isMuted=!1,this.schedulerTimer=null,this.eventIndex=0,this.loopStartTime=0,this._wasPlayingBeforeHide=!1,typeof document<"u"&&document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?(this._wasPlayingBeforeHide=this.isPlaying&&!this.isMuted,this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})):this._wasPlayingBeforeHide&&!this.isMuted&&this.ctx.resume().catch(()=>{}))})}_ensureContext(){if(this.ctx)return this.ctx;if(typeof window>"u")return null;const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;const e=new t;return this.ctx=e,this.masterGain=e.createGain(),this.masterGain.gain.value=.65,this.masterGain.connect(e.destination),this.dryGain=e.createGain(),this.dryGain.gain.value=.72,this.dryGain.connect(this.masterGain),this.wetGain=e.createGain(),this.wetGain.gain.value=.38,this.wetGain.connect(this.masterGain),this.convolver=e.createConvolver(),this.convolver.buffer=this._createReverbImpulse(e,2.3,2.8),this.convolver.connect(this.wetGain),e}_createReverbImpulse(t,e,o){const i=t.sampleRate,n=Math.floor(i*e),r=t.createBuffer(2,n,i);for(let l=0;l<2;l++){const m=r.getChannelData(l);let u=0;for(let b=0;b<n;b++){const d=b/n,f=Math.pow(1-d,o),v=Math.random()*2-1;u=u*.74+v*.26,m[b]=u*f*(b<600?b/600:1)}}return r}_triggerTine(t,e,o=.8,i=2){const n=this.ctx;if(!n||this.isMuted)return;const r=mi(e),l=n.createGain();l.connect(this.dryGain),l.connect(this.convolver);const m=Math.max(.01,o*.16);l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(m,t+.006),l.gain.exponentialRampToValueAtTime(m*.38,t+.22),l.gain.exponentialRampToValueAtTime(1e-4,t+i);const u=n.createOscillator();if(u.type="sine",u.frequency.setValueAtTime(r,t),u.connect(l),u.start(t),u.stop(t+i+.04),r*3<n.sampleRate*.45){const b=n.createGain();b.gain.setValueAtTime(1e-4,t),b.gain.linearRampToValueAtTime(m*.35,t+.003),b.gain.exponentialRampToValueAtTime(1e-4,t+.14),b.connect(this.dryGain),b.connect(this.convolver);const d=n.createOscillator();d.type="triangle",d.frequency.setValueAtTime(r*2,t),d.connect(b),d.start(t),d.stop(t+.16);const f=n.createGain();f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(m*.22,t+.002),f.gain.exponentialRampToValueAtTime(1e-4,t+.075),f.connect(this.convolver);const v=n.createOscillator();v.type="sine",v.frequency.setValueAtTime(r*4.02,t),v.connect(f),v.start(t),v.stop(t+.09)}}async unlock(){const t=this._ensureContext();if(t&&t.state==="suspended")try{await t.resume()}catch{}}setSong(t,e=!1){const o=Math.max(0,Math.min(this.scores.length-1,Number(t)||0)),i=o!==this.songIndex;this.songIndex=o,this.isPlaying&&(i||e)&&this._resetLoopClock(.08)}_resetLoopClock(t=.05){this.ctx&&(this.eventIndex=0,this.loopStartTime=this.ctx.currentTime+t)}start(t=.1){const e=this._ensureContext();e&&(e.state==="suspended"&&e.resume().catch(()=>{}),this.schedulerTimer&&clearInterval(this.schedulerTimer),this.isPlaying=!0,this._resetLoopClock(t),this.schedulerTimer=setInterval(()=>{this._scheduleTick()},75))}stop(){this.isPlaying=!1,this.schedulerTimer&&(clearInterval(this.schedulerTimer),this.schedulerTimer=null)}toggleMute(){this.isMuted=!this.isMuted;const t=this._ensureContext();if(t&&this.masterGain){const e=t.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(this.isMuted?1e-4:.65,e,.06),this.isMuted||(t.state==="suspended"&&t.resume().catch(()=>{}),this.isPlaying||this.start(.05))}return this.isMuted}_scheduleTick(){if(!this.isPlaying||!this.ctx||this.ctx.state!=="running")return;const t=this.scores[this.songIndex];if(!t)return;const e=60/t.bpm,i=this.ctx.currentTime+.24;let n=0;for(;n++<64;){this.eventIndex>=t.events.length&&(this.eventIndex=0,this.loopStartTime+=t.totalBeats*e);const r=t.events[this.eventIndex],l=this.loopStartTime+r[0]*e;if(l<=i)l>=this.ctx.currentTime-.05&&this._triggerTine(Math.max(this.ctx.currentTime,l),r[1],r[2],r[3]),this.eventIndex++;else break}}playLightUpChime(){const t=this._ensureContext();if(!t||this.isMuted)return;t.state==="suspended"&&t.resume().catch(()=>{});const e=[s.F5,s.G5,s.A5,s.C6,s.D6,s.F6,s.G6,s.A6,s.C7],o=t.currentTime+.02;e.forEach((i,n)=>{const r=o+n*.095,l=.52+n*.038;this._triggerTine(r,i,Math.min(.9,l),2.4)})}playWishSparkle(){const t=this._ensureContext();if(!t||this.isMuted)return;t.state==="suspended"&&t.resume().catch(()=>{});const e=[s.A6,s.F6,s.C7,s.A6,s.G6,s.F6,s.C7],o=t.currentTime+.01;e.forEach((i,n)=>{this._triggerTine(o+n*.06,i,.56,1.65)})}playEnvelopeChime(){const t=this._ensureContext();if(!t||this.isMuted)return;t.state==="suspended"&&t.resume().catch(()=>{});const e=t.currentTime+.01;this._triggerTine(e,s.F6,.48,1.5),this._triggerTine(e+.11,s.A6,.56,1.9)}}const ge={type:"change"},ee={type:"start"},Ae={type:"end"},Gt=new ze,be=new Ue,wi=Math.cos(70*et.DEG2RAD),U=new G,Z=2*Math.PI,P={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xt=1e-6;class xi extends Ie{constructor(t,e=null){super(t,e),this.state=P.NONE,this.enabled=!0,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xt.ROTATE,MIDDLE:xt.DOLLY,RIGHT:xt.PAN},this.touches={ONE:wt.ROTATE,TWO:wt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new he,this._lastTargetPosition=new G,this._quat=new he().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ce,this._sphericalDelta=new ce,this._scale=1,this._panOffset=new G,this._rotateStart=new A,this._rotateEnd=new A,this._rotateDelta=new A,this._panStart=new A,this._panEnd=new A,this._panDelta=new A,this._dollyStart=new A,this._dollyEnd=new A,this._dollyDelta=new A,this._dollyDirection=new G,this._mouse=new A,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mi.bind(this),this._onPointerDown=Ci.bind(this),this._onPointerUp=_i.bind(this),this._onContextMenu=ki.bind(this),this._onMouseWheel=Si.bind(this),this._onKeyDown=Ei.bind(this),this._onTouchStart=Ai.bind(this),this._onTouchMove=Bi.bind(this),this._onMouseDown=Ti.bind(this),this._onMouseMove=Pi.bind(this),this._interceptControlDown=Li.bind(this),this._interceptControlUp=Ri.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ge),this.update(),this.state=P.NONE}update(t=null){const e=this.object.position;U.copy(e).sub(this.target),U.applyQuaternion(this._quat),this._spherical.setFromVector3(U),this.autoRotate&&this.state===P.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let o=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(o)&&isFinite(i)&&(o<-Math.PI?o+=Z:o>Math.PI&&(o-=Z),i<-Math.PI?i+=Z:i>Math.PI&&(i-=Z),o<=i?this._spherical.theta=Math.max(o,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(o+i)/2?Math.max(o,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let n=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),n=r!=this._spherical.radius}if(U.setFromSpherical(this._spherical),U.applyQuaternion(this._quatInverse),e.copy(this.target).add(U),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const l=U.length();r=this._clampDistance(l*this._scale);const m=l-r;this.object.position.addScaledVector(this._dollyDirection,m),this.object.updateMatrixWorld(),n=!!m}else if(this.object.isOrthographicCamera){const l=new G(this._mouse.x,this._mouse.y,0);l.unproject(this.object);const m=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),n=m!==this.object.zoom;const u=new G(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(l),this.object.updateMatrixWorld(),r=U.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Gt.origin.copy(this.object.position),Gt.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Gt.direction))<wi?this.object.lookAt(this.target):(be.setFromNormalAndCoplanarPoint(this.object.up,this.target),Gt.intersectPlane(be,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),n=!0)}return this._scale=1,this._performCursorZoom=!1,n||this._lastPosition.distanceToSquared(this.object.position)>Xt||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xt||this._lastTargetPosition.distanceToSquared(this.target)>Xt?(this.dispatchEvent(ge),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Z/60*this.autoRotateSpeed*t:Z/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){U.setFromMatrixColumn(e,0),U.multiplyScalar(-t),this._panOffset.add(U)}_panUp(t,e){this.screenSpacePanning===!0?U.setFromMatrixColumn(e,1):(U.setFromMatrixColumn(e,0),U.crossVectors(this.object.up,U)),U.multiplyScalar(t),this._panOffset.add(U)}_pan(t,e){const o=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;U.copy(i).sub(this.target);let n=U.length();n*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*n/o.clientHeight,this.object.matrix),this._panUp(2*e*n/o.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/o.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/o.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const o=this.domElement.getBoundingClientRect(),i=t-o.left,n=e-o.top,r=o.width,l=o.height;this._mouse.x=i/r*2-1,this._mouse.y=-(n/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Z*this._rotateDelta.x/e.clientHeight),this._rotateUp(Z*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Z*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Z*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Z*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Z*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),o=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(o,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),o=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(o,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),o=t.pageX-e.x,i=t.pageY-e.y,n=Math.sqrt(o*o+i*i);this._dollyStart.set(0,n)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const o=this._getSecondPointerPosition(t),i=.5*(t.pageX+o.x),n=.5*(t.pageY+o.y);this._rotateEnd.set(i,n)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Z*this._rotateDelta.x/e.clientHeight),this._rotateUp(Z*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),o=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(o,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),o=t.pageX-e.x,i=t.pageY-e.y,n=Math.sqrt(o*o+i*i);this._dollyEnd.set(0,n),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(r,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new A,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,o={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:o.deltaY*=16;break;case 2:o.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(o.deltaY*=10),o}}function Ci(a){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(a.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(a)&&(this._addPointer(a),a.pointerType==="touch"?this._onTouchStart(a):this._onMouseDown(a)))}function Mi(a){this.enabled!==!1&&(a.pointerType==="touch"?this._onTouchMove(a):this._onMouseMove(a))}function _i(a){switch(this._removePointer(a),this._pointers.length){case 0:this.domElement.releasePointerCapture(a.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ae),this.state=P.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ti(a){let t;switch(a.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(a),this.state=P.DOLLY;break;case xt.ROTATE:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=P.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=P.ROTATE}break;case xt.PAN:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=P.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=P.PAN}break;default:this.state=P.NONE}this.state!==P.NONE&&this.dispatchEvent(ee)}function Pi(a){switch(this.state){case P.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(a);break;case P.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(a);break;case P.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(a);break}}function Si(a){this.enabled===!1||this.enableZoom===!1||this.state!==P.NONE||(a.preventDefault(),this.dispatchEvent(ee),this._handleMouseWheel(this._customWheelEvent(a)),this.dispatchEvent(Ae))}function Ei(a){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(a)}function Ai(a){switch(this._trackPointer(a),this._pointers.length){case 1:switch(this.touches.ONE){case wt.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(a),this.state=P.TOUCH_ROTATE;break;case wt.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(a),this.state=P.TOUCH_PAN;break;default:this.state=P.NONE}break;case 2:switch(this.touches.TWO){case wt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(a),this.state=P.TOUCH_DOLLY_PAN;break;case wt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(a),this.state=P.TOUCH_DOLLY_ROTATE;break;default:this.state=P.NONE}break;default:this.state=P.NONE}this.state!==P.NONE&&this.dispatchEvent(ee)}function Bi(a){switch(this._trackPointer(a),this.state){case P.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(a),this.update();break;case P.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(a),this.update();break;case P.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(a),this.update();break;case P.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(a),this.update();break;default:this.state=P.NONE}}function ki(a){this.enabled!==!1&&a.preventDefault()}function Li(a){a.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ri(a){a.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Be={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Pt{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Di=new Ge(-1,1,1,-1,0,1);class Fi extends At{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}}const Ii=new Fi;class ie{constructor(t){this._mesh=new bt(Ii,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Di)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class zi extends Pt{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ot?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Nt.clone(t.uniforms),this.material=new ot({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ie(this.material)}render(t,e,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ve extends Pt{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,o){const i=t.getContext(),n=t.state;n.buffers.color.setMask(!1),n.buffers.depth.setMask(!1),n.buffers.color.setLocked(!0),n.buffers.depth.setLocked(!0);let r,l;this.inverse?(r=0,l=1):(r=1,l=0),n.buffers.stencil.setTest(!0),n.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),n.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),n.buffers.stencil.setClear(l),n.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),n.buffers.color.setLocked(!1),n.buffers.depth.setLocked(!1),n.buffers.color.setMask(!0),n.buffers.depth.setMask(!0),n.buffers.stencil.setLocked(!1),n.buffers.stencil.setFunc(i.EQUAL,1,4294967295),n.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),n.buffers.stencil.setLocked(!0)}}class Ui extends Pt{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Gi{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const o=t.getSize(new A);this._width=o.width,this._height=o.height,e=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kt}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new zi(Be),this.copyPass.material.blending=Oe,this.clock=new Te}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let o=!1;for(let i=0,n=this.passes.length;i<n;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),r.needsSwap){if(o){const l=this.renderer.getContext(),m=this.renderer.state.buffers.stencil;m.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),m.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}ve!==void 0&&(r instanceof ve?o=!0:r instanceof Ui&&(o=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new A);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const o=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(o,i),this.renderTarget2.setSize(o,i);for(let n=0;n<this.passes.length;n++)this.passes[n].setSize(o,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Oi extends Pt{constructor(t,e,o=null,i=null,n=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=o,this.clearColor=i,this.clearAlpha=n,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new E}render(t,e,o){const i=t.autoClear;t.autoClear=!1;let n,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(n=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(n),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const Ni={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new E(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ct extends Pt{constructor(t,e,o,i){super(),this.strength=e!==void 0?e:1,this.radius=o,this.threshold=i,this.resolution=t!==void 0?new A(t.x,t.y):new A(256,256),this.clearColor=new E(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(n,r,{type:kt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Bt(n,r,{type:kt});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const v=new Bt(n,r,{type:kt});v.texture.name="UnrealBloomPass.v"+d,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),n=Math.round(n/2),r=Math.round(r/2)}const l=Ni;this.highPassUniforms=Nt.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ot({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const m=[3,5,7,9,11];n=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(m[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new A(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const b=Be;this.copyUniforms=Nt.clone(b.uniforms),this.blendMaterial=new ot({uniforms:this.copyUniforms,vertexShader:b.vertexShader,fragmentShader:b.fragmentShader,blending:dt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new E,this.oldClearAlpha=1,this.basic=new Lt,this.fsQuad=new ie(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let o=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(o,i);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(o,i),this.renderTargetsVertical[n].setSize(o,i),this.separableBlurMaterials[n].uniforms.invSize.value=new A(1/o,1/i),o=Math.round(o/2),i=Math.round(i/2)}render(t,e,o,i,n){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),n&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=o.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let l=this.renderTargetBright;for(let m=0;m<this.nMips;m++)this.fsQuad.material=this.separableBlurMaterials[m],this.separableBlurMaterials[m].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[m].uniforms.direction.value=Ct.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[m]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[m].uniforms.colorTexture.value=this.renderTargetsHorizontal[m].texture,this.separableBlurMaterials[m].uniforms.direction.value=Ct.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[m]),t.clear(),this.fsQuad.render(t),l=this.renderTargetsVertical[m];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(t*t))/t);return new ot({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new A(.5,.5)},direction:{value:new A(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new ot({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ct.BlurDirectionX=new A(1,0);Ct.BlurDirectionY=new A(0,1);const Hi={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Wi extends Pt{constructor(){super();const t=Hi;this.uniforms=Nt.clone(t.uniforms),this.material=new Ne({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ie(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},He.getTransfer(this._outputColorSpace)===We&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===je?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ve?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ye?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Pe?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ze?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ke&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ji=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`,Vi=`
  uniform vec3 uBgTop;
  uniform vec3 uBgMid;
  uniform vec3 uBgBottom;
  uniform vec3 uBgGlow;
  varying vec2 vUv;

  void main() {
    // Vertical midnight-sky gradient
    vec3 sky = mix(uBgBottom, uBgMid, smoothstep(0.0, 0.52, vUv.y));
    sky = mix(sky, uBgTop, smoothstep(0.48, 1.0, vUv.y));

    // Subtle atmospheric nebula aura behind the birthday cake center
    vec2 centered = (vUv - vec2(0.5, 0.46)) * vec2(1.12, 1.0);
    float radial = exp(-dot(centered, centered) * 4.2);
    sky += uBgGlow * radial * 0.14;

    gl_FragColor = vec4(sky, 1.0);
  }
`,Yi=`
  uniform float uTime;
  uniform float uMorph;
  uniform float uPixelRatio;

  uniform vec3 uCakeTier1;
  uniform vec3 uCakeTier2;
  uniform vec3 uCakeTier3;
  uniform vec3 uFrostingTip;
  uniform vec3 uRibbonPrimary;
  uniform vec3 uRibbonSecondary;
  uniform vec3 uSprinkleA;
  uniform vec3 uSprinkleB;
  uniform vec3 uCandleBody;
  uniform vec3 uFlameGlow;
  uniform vec3 uGroundRing;

  attribute vec3 aScatter;
  // aColorMix.x: role
  //   0 = bottom tier (tier 1)
  //   1 = middle tier (tier 2)
  //   2 = top tier    (tier 3)
  //   3 = piped frosting garlands & scalloped rims
  //   4 = ascending spiral starlight ribbons
  //   5 = twinkling 4-point diamond star sprinkles / sugar pearls
  //   6 = ground starlight pedestal rings
  //   7 = top birthday candle body
  // aColorMix.y: normalized height / progress param (0..1)
  // aColorMix.z: variant (shell depth, tier affinity, ribbon strand, stripe factor)
  attribute vec3 aColorMix;
  attribute vec3 aMeta; // x: baseSize, y: phase, z: formation delay

  varying vec3 vColor;
  varying float vAlpha;
  varying float vRole;

  mat2 rot2d(float a) {
    float s = sin(a);
    float c = cos(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    float role = aColorMix.x;
    float h = aColorMix.y;
    float variant = aColorMix.z;
    float baseSize = aMeta.x;
    float phase = aMeta.y;
    float delay = aMeta.z;

    // Staggered bottom-to-top condensation progress
    float localT = clamp((uMorph - delay) / max(0.001, 1.0 - delay), 0.0, 1.0);
    float ease = localT * localT * localT * (localT * (localT * 6.0 - 15.0) + 10.0);

    // Ambient cosmic stardust drift when scattered (uMorph = 0)
    vec3 scatterPos = aScatter;
    scatterPos.xz = rot2d(uTime * 0.055 + phase * 0.18) * scatterPos.xz;
    scatterPos.y += sin(uTime * 0.52 + phase) * 0.28;

    // Target 3D cake sculpture position with subtle living shimmer
    vec3 targetPos = position;
    if (role < 3.5) {
      float breath = sin(uTime * 1.15 + h * 5.0 + phase) * 0.012 * (0.4 + variant * 0.6);
      targetPos.x += breath;
      targetPos.z += cos(uTime * 1.02 + h * 4.2 + phase) * 0.012 * (0.4 + variant * 0.6);
    } else if (role > 5.5 && role < 6.5) {
      // Counter-rotating ground starlight pedestal rings
      targetPos.xz = rot2d(-uTime * 0.13 * (0.62 + variant * 0.65)) * targetPos.xz;
    }

    // Helical vortex condensation from scattered nebula into the 3-tier birthday cake
    vec3 pos = mix(scatterPos, targetPos, ease);
    float swirl = (1.0 - ease) * (4.6 + h * 3.3);
    pos.xz = rot2d(swirl) * pos.xz;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);

    // Subtle 3D depth shading so front cylinders & garlands pop over back walls
    float depthShade = clamp(1.13 - (-mvPosition.z - 8.8) * 0.044, 0.66, 1.16);
    float twinkle = 0.5 + 0.5 * sin(uTime * (1.85 + variant * 1.65) + phase);

    vec3 col = uCakeTier2;
    float alpha = 0.26;

    if (role < 2.5) {
      // Jewel-toned cylindrical cake tiers & flat circular terraces
      vec3 tierBase = uCakeTier1;
      if (role > 0.5 && role < 1.5) {
        tierBase = uCakeTier2;
      } else if (role >= 1.5) {
        tierBase = uCakeTier3;
      }
      // Subtle gradient from rich velvety inner shell toward luminous outer frosted surface
      vec3 shaded = mix(tierBase * 0.78, tierBase * 1.14, smoothstep(0.18, 0.95, variant));
      col = mix(shaded, uFrostingTip, smoothstep(0.86, 1.0, variant) * 0.22);
      col *= depthShade * (0.74 + 0.32 * twinkle);
      alpha = mix(0.22, 0.46, smoothstep(0.15, 1.0, variant)) * (0.72 + 0.28 * twinkle);
    } else if (role < 3.5) {
      // Scalloped piped-cream frosting garlands, rims & candle collar
      vec3 tierTint = uCakeTier1;
      if (variant > 0.25 && variant < 0.75) {
        tierTint = uCakeTier2;
      } else if (variant >= 0.75) {
        tierTint = uCakeTier3;
      }
      col = mix(tierTint, uFrostingTip, 0.84);
      col *= depthShade * (0.78 + 0.28 * twinkle);
      alpha = 0.36 + 0.24 * twinkle;
    } else if (role < 4.5) {
      // Ascending spiral starlight ribbons with flowing upward wave
      float flow = 0.5 + 0.5 * sin(h * 18.0 - uTime * 2.45 + variant * 3.14159265);
      float crest = pow(flow, 2.3);
      col = mix(uRibbonSecondary, uRibbonPrimary, 0.28 + 0.72 * flow);
      col *= (0.76 + 0.64 * crest) * depthShade;
      alpha = (0.20 + 0.34 * flow) * (0.75 + 0.25 * twinkle);
    } else if (role < 5.5) {
      // Twinkling 4-point diamond star sprinkles & sugar pearls (selective HDR bloom)
      float pulse = pow(0.5 + 0.5 * sin(uTime * 2.65 + phase), 2.6);
      col = mix(uSprinkleB, uSprinkleA, variant);
      col *= 0.94 + 1.14 * pulse;
      alpha = 0.56 + 0.38 * pulse;
      baseSize *= 0.92 + 0.34 * pulse;
    } else if (role < 6.5) {
      // Ground starlight pedestal halo rings
      col = mix(uGroundRing, uRibbonPrimary, variant * 0.5) * 0.88;
      alpha = (0.14 + 0.24 * twinkle) * ease;
    } else {
      // Top slender crystal/stardust birthday candle body with spiral stripe & warm top glow
      vec3 stripeAccent = mix(uCakeTier2, uRibbonSecondary, 0.52);
      col = mix(uCandleBody, stripeAccent, smoothstep(0.48, 0.88, variant) * 0.64);
      // Warm subsurface candlelight illumination near the candle wick top
      float topWarmth = smoothstep(0.62, 1.0, h);
      col = mix(col, uFlameGlow, topWarmth * 0.48);
      col *= depthShade * (0.82 + 0.28 * twinkle + 0.24 * topWarmth);
      alpha = 0.42 + 0.22 * twinkle + 0.14 * topWarmth;
    }

    float preLightAlpha = 0.20 + 0.32 * twinkle;
    if (role > 5.5 && role < 6.5) {
      preLightAlpha = 0.05;
    }
    vAlpha = mix(preLightAlpha, alpha, ease);
    vColor = col;
    vRole = role;

    float perspectiveSize = baseSize * uPixelRatio * (92.0 / max(1.2, -mvPosition.z));
    gl_PointSize = clamp(perspectiveSize * mix(0.85, 1.0, ease), 1.1, 42.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,Zi=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vRole;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    float mask = 0.0;
    if (vRole > 4.5 && vRole < 5.5) {
      // Crisp 4-point diamond star glint for fairy sprinkles & sugar pearls
      float core = exp(-dist * dist * 46.0);
      float rayX = exp(-abs(uv.y) * 24.0) * exp(-abs(uv.x) * 5.2);
      float rayY = exp(-abs(uv.x) * 24.0) * exp(-abs(uv.y) * 5.2);
      float halo = (1.0 - smoothstep(0.0, 0.48, dist)) * 0.18;
      mask = clamp(core + (rayX + rayY) * 0.62 + halo, 0.0, 1.35);
    } else {
      // Crisp pinpoint stardust jewel so individual cake tiers & frosting stay vivid
      float core = exp(-dist * dist * 40.0);
      float halo = pow(max(0.0, 1.0 - dist * 2.0), 2.6) * 0.21;
      mask = core + halo;
    }

    float finalAlpha = vAlpha * mask;
    if (finalAlpha < 0.004) discard;
    gl_FragColor = vec4(vColor * finalAlpha, finalAlpha);
  }
`,Ki=`
  uniform float uTime;
  uniform float uWishPulse;
  varying float vT;
  varying float vFacing;

  void main() {
    // Normalized height from wick base (0.0) to teardrop tip (1.0)
    float t = clamp(position.y / 0.68, 0.0, 1.0);
    vT = t;

    vec3 pos = position;
    float swayAmp = t * t * (1.0 + uWishPulse * 0.85);
    pos.x += (sin(uTime * 7.1 + t * 4.2) * 0.028 + sin(uTime * 13.4) * 0.011) * swayAmp;
    pos.z += (cos(uTime * 6.3 + t * 3.9) * 0.025 + cos(uTime * 11.8) * 0.010) * swayAmp;
    pos.y *= 1.0 + (sin(uTime * 9.2) * 0.055 + sin(uTime * 15.6) * 0.028 + uWishPulse * 0.18) * t;

    vec3 rawNormal = normalMatrix * normal;
    float nLen = length(rawNormal);
    vec3 viewNormal = nLen > 0.0001 ? (rawNormal / nLen) : vec3(0.0, 0.0, 1.0);
    vFacing = clamp(abs(viewNormal.z), 0.0, 1.0);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,Xi=`
  uniform vec3 uFlameCore;
  uniform vec3 uFlameGlow;
  uniform float uOpacity;
  uniform float uWishPulse;
  varying float vT;
  varying float vFacing;

  void main() {
    float rimSoft = pow(vFacing, 1.25);
    float verticalMask = smoothstep(0.0, 0.14, vT) * (1.0 - smoothstep(0.70, 1.0, vT));
    float tipTail = (1.0 - smoothstep(0.84, 1.0, vT)) * pow(vFacing, 2.1) * 0.46;
    float shapeAlpha = clamp(rimSoft * verticalMask + tipTail, 0.0, 1.0);

    // Subtle warm blue-violet wick base -> golden-amber body -> hot cream-white flame heart
    vec3 wickBlue = vec3(0.24, 0.44, 0.96);
    vec3 bodyCol = mix(wickBlue, uFlameGlow, smoothstep(0.02, 0.24, vT));
    float coreWeight = pow(vFacing, 2.3) * smoothstep(0.06, 0.28, vT) * (1.0 - smoothstep(0.54, 0.92, vT));
    vec3 col = mix(bodyCol, uFlameCore, clamp(coreWeight * 0.92, 0.0, 1.0));

    float hdrGain = 1.08 + 0.36 * coreWeight + uWishPulse * 0.55;
    float a = shapeAlpha * uOpacity;
    if (a < 0.004) discard;
    gl_FragColor = vec4(col * hdrGain * a, a);
  }
`,$i=`
  uniform float uTime;
  uniform float uAppear;
  uniform float uPixelRatio;
  attribute vec3 aSpark; // x: speed, y: phase, z: radialSpread
  varying float vAlpha;
  varying float vHeat;

  void main() {
    float life = fract(uTime * aSpark.x + aSpark.y);
    vHeat = 1.0 - life;
    vAlpha = sin(life * 3.14159265) * uAppear * 0.82;

    float angle = aSpark.y * 6.2831853 + uTime * 2.6 + life * 4.2;
    float r = aSpark.z * (0.35 + 0.85 * life);
    vec3 pos = vec3(
      cos(angle) * r + sin(uTime * 5.2 + aSpark.y * 6.0) * 0.025 * life,
      0.14 + life * 0.66,
      sin(angle) * r + cos(uTime * 4.7 + aSpark.y * 6.0) * 0.025 * life
    );

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = clamp((0.28 + 0.32 * vHeat) * uPixelRatio * (110.0 / max(1.2, -mvPosition.z)), 1.0, 18.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,Qi=`
  uniform vec3 uFlameCore;
  uniform vec3 uFlameGlow;
  varying float vAlpha;
  varying float vHeat;

  void main() {
    if (vAlpha <= 0.004) discard;
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float mask = exp(-d * d * 32.0);
    float a = vAlpha * mask;
    vec3 col = mix(uFlameGlow, uFlameCore, vHeat * 0.75) * 1.2;
    gl_FragColor = vec4(col * a, a);
  }
`,qi=`
  uniform float uTime;
  uniform float uPixelRatio;
  attribute vec3 aDrift; // x: signedVerticalSpeed, y: swayAmp, z: phase
  attribute vec2 aStyle; // x: baseSize, y: colorMixSeed
  varying float vOpacity;
  varying float vSeed;

  void main() {
    vec3 pos = position;
    float span = 16.0;
    float yOffset = mod(pos.y + 8.0 + uTime * aDrift.x, span) - 8.0;
    pos.y = yOffset;
    pos.x += sin(uTime * 0.62 + aDrift.z) * aDrift.y;
    pos.z += cos(uTime * 0.51 + aDrift.z * 1.3) * aDrift.y;

    float edgeFade = smoothstep(-8.0, -5.6, pos.y) * (1.0 - smoothstep(5.6, 8.0, pos.y));
    vOpacity = edgeFade * (0.20 + 0.20 * sin(uTime * 1.55 + aDrift.z));
    vSeed = aStyle.y;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = clamp(aStyle.x * uPixelRatio * (115.0 / max(1.5, -mvPosition.z)), 1.0, 18.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,Ji=`
  uniform vec3 uConfetti;
  uniform vec3 uRibbonPrimary;
  uniform vec3 uSprinkleB;
  varying float vOpacity;
  varying float vSeed;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float soft = pow(max(0.0, 1.0 - d * 2.0), 2.1);
    float a = vOpacity * soft;
    if (a < 0.003) discard;

    vec3 col = uConfetti;
    if (vSeed > 0.82) {
      col = mix(uConfetti, uSprinkleB, 0.55);
    } else if (vSeed > 0.58) {
      col = mix(uConfetti, uRibbonPrimary, 0.6);
    }
    gl_FragColor = vec4(col * a, a);
  }
`,ts=`
  uniform float uPixelRatio;
  attribute float aSize;
  attribute float aLife;
  attribute vec3 aColor;
  varying float vLife;
  varying vec3 vColor;

  void main() {
    vLife = aLife;
    vColor = aColor;
    if (aLife <= 0.001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aSize * (0.45 + 0.75 * aLife) * uPixelRatio * (135.0 / max(1.2, -mvPosition.z)), 1.0, 36.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,es=`
  varying float vLife;
  varying vec3 vColor;

  void main() {
    if (vLife <= 0.001) discard;
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float core = exp(-d * d * 30.0);
    float crossRay = (exp(-abs(uv.x) * 24.0) + exp(-abs(uv.y) * 24.0)) * exp(-d * 5.0) * 0.35;
    float a = clamp((core + crossRay) * vLife, 0.0, 1.0);
    gl_FragColor = vec4(vColor * 1.25 * a, a);
  }
`;function is(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),o=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);o.addColorStop(0,"rgba(255, 255, 255, 0.92)"),o.addColorStop(.18,"rgba(255, 240, 205, 0.48)"),o.addColorStop(.45,"rgba(255, 198, 115, 0.15)"),o.addColorStop(1,"rgba(255, 180, 95, 0.0)"),e.fillStyle=o,e.fillRect(0,0,128,128);const i=new ai(t);return i.needsUpdate=!0,i}function ye(a,t,e=24,o=26){const i=[];for(let n=0;n<=o;n++){const r=n/o,l=Math.sin(Math.PI*r)*Math.pow(1-r,.58)*1.42,m=n===0||n===o?0:Math.max(5e-4,l*t);i.push(new A(m,r*a))}return new oi(i,e)}function ss(a,t){const e=new Qt,o={uTime:{value:0},uWishPulse:{value:0},uOpacity:{value:.9},uFlameCore:{value:a.flameCore},uFlameGlow:{value:a.flameGlow}},i=ye(.68,.165,24,28),n=new ot({uniforms:o,vertexShader:Ki,fragmentShader:Xi,transparent:!0,depthWrite:!1,blending:dt,side:ti}),r=new bt(i,n);e.add(r);const l=ye(.35,.072,18,18),m=new Lt({color:new E("#fffef2"),transparent:!0,opacity:.9,depthWrite:!1,blending:dt}),u=new bt(l,m);u.position.y=.055,e.add(u);const b=30,d=new Float32Array(b*3),f=new Float32Array(b*3);for(let F=0;F<b;F++)f[F*3+0]=.42+Math.random()*.55,f[F*3+1]=Math.random(),f[F*3+2]=.025+Math.random()*.085;const v=new At;v.setAttribute("position",new $(d,3)),v.setAttribute("aSpark",new $(f,3));const _={uTime:{value:0},uAppear:{value:0},uPixelRatio:{value:t},uFlameCore:{value:a.flameCore},uFlameGlow:{value:a.flameGlow}},R=new ot({uniforms:_,vertexShader:$i,fragmentShader:Qi,transparent:!0,depthWrite:!1,blending:dt}),h=new Ot(v,R);e.add(h);const D=new ei({map:is(),color:new E("#fb923c"),transparent:!0,opacity:.36,blending:dt,depthWrite:!1}),L=new ii(D);L.position.set(0,.29,0),L.scale.set(1.32,1.32,1.32),e.add(L);const W=new si(.9,14,14),B=new Lt({visible:!1}),O=new bt(W,B);return O.position.set(0,.29,0),e.add(O),{group:e,outerMesh:r,innerMesh:u,innerCoreMat:m,flameUniforms:o,flameSparkUniforms:_,haloMat:D,haloSprite:L,hitMesh:O}}class os{constructor(t,e="champagne",o={}){this.container=t,this.callbacks=o,this.isMobile=window.matchMedia("(max-width: 768px)").matches||"ontouchstart"in window,this.dpr=Math.min(window.devicePixelRatio||1,this.isMobile?1.85:2),this.currentTheme=Ht(e),this.targetColors=this._extractThreeColors(this.currentTheme),this.liveColors=this._extractThreeColors(this.currentTheme),this.morphProgress=0,this.isLightingUp=!1,this.isLit=!1,this.lightUpStart=0,this.lightUpDuration=3.1,this.wishPulse=0,this.clock=new Te,this.raycaster=new Xe,this.pointerDownPos={x:0,y:0,time:0},this.lastTrailSpawnPos={x:-999,y:-999},this._initRendererAndScene(),this._initSkyBackdropMesh(),this._initCameraAndControls(),this._initPostProcessing(),this._buildCakeParticles(),this._buildCandleCoreAndFlame(),this._buildConfettiField(),this._buildInteractiveFXPool(),this._bindEvents(),this._onResize(),this._animate=this._animate.bind(this),this._rafId=requestAnimationFrame(this._animate)}_extractThreeColors(t){return{bgTop:new E(t.bgTop),bgMid:new E(t.bgMid),bgBottom:new E(t.bgBottom),cakeTier1:new E(t.cakeTier1),cakeTier2:new E(t.cakeTier2),cakeTier3:new E(t.cakeTier3),frostingTip:new E(t.frostingTip),ribbonPrimary:new E(t.ribbonPrimary),ribbonSecondary:new E(t.ribbonSecondary),sprinkleA:new E(t.sprinkleA),sprinkleB:new E(t.sprinkleB),candleBody:new E(t.candleBody),flameCore:new E(t.flameCore),flameGlow:new E(t.flameGlow),groundRing:new E(t.groundRing),confetti:new E(t.confetti)}}_initRendererAndScene(){this.scene=new $e,this.renderer=new Qe({antialias:!1,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=Pe,this.renderer.toneMappingExposure=1.05,this.renderer.setClearColor(this.liveColors.bgTop,1),this.container.appendChild(this.renderer.domElement),this.cakeGroup=new Qt,this.cakeGroup.position.y=.08,this.scene.add(this.cakeGroup)}_initSkyBackdropMesh(){const t=new qe(2,2);this.skyUniforms={uBgTop:{value:this.liveColors.bgTop},uBgMid:{value:this.liveColors.bgMid},uBgBottom:{value:this.liveColors.bgBottom},uBgGlow:{value:this.liveColors.cakeTier2}};const e=new ot({uniforms:this.skyUniforms,vertexShader:ji,fragmentShader:Vi,depthWrite:!1,depthTest:!1}),o=new bt(t,e);o.frustumCulled=!1,o.renderOrder=-1e3,this.scene.add(o)}_computeIdealCameraDistance(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),o=t/e,i=et.degToRad(45*.5),n=Math.tan(i),r=9.85/(2*n),l=6.25/(2*n*o);return et.clamp(Math.max(r,l),11.2,16.6)}_initCameraAndControls(){const t=window.innerWidth/Math.max(1,window.innerHeight);this.camera=new Je(45,t,.1,100);const e=this._computeIdealCameraDistance();this.camera.position.set(0,1.95,e),this.controls=new xi(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.enablePan=!1,this.controls.autoRotate=!0,this.controls.autoRotateSpeed=.62,this.controls.minDistance=6.2,this.controls.maxDistance=20.5,this.controls.minPolarAngle=.46,this.controls.maxPolarAngle=1.76,this.controls.target.set(0,.28,0)}_initPostProcessing(){const t=window.innerWidth,e=window.innerHeight;let o;this.renderer.capabilities.isWebGL2&&(o=new Bt(t*this.dpr,e*this.dpr,{type:kt,samples:0})),this.composer=new Gi(this.renderer,o),this.composer.setPixelRatio(this.dpr),this.composer.setSize(t,e);const i=new Oi(this.scene,this.camera);this.composer.addPass(i),this.bloomPass=new Ct(new A(t,e),.52,.38,.66),this.composer.addPass(this.bloomPass);const n=new Wi;this.composer.addPass(n)}_buildCakeParticles(){const t=this.isMobile?1e4:14e3,e=this.isMobile?2400:3200,o=this.isMobile?420:550,i=this.isMobile?1350:1800,n=this.isMobile?1050:1500,r=this.isMobile?120:180,l=[{tierIdx:0,yMin:-2.8,yMax:-1.15,radius:2.45,rInner:1.66,lobes:14,count:Math.round(t*.47)},{tierIdx:1,yMin:-1.15,yMax:.35,radius:1.72,rInner:1.03,lobes:12,count:Math.round(t*.33)},{tierIdx:2,yMin:.35,yMax:1.65,radius:1.08,rInner:.12,lobes:10,count:t-Math.round(t*.47)-Math.round(t*.33)}],m=t+e+o+i+n+r,u=new Float32Array(m*3),b=new Float32Array(m*3),d=new Float32Array(m*3),f=new Float32Array(m*3),v=-2.95,_=2.95,R=x=>et.clamp((x-v)/(_-v),0,1);let h=0;const D=x=>{const C=Math.random(),y=Math.random(),M=C*Math.PI*2,T=Math.acos(2*y-1),k=4.2+Math.pow(Math.random(),.7)*9.4;b[x*3+0]=k*Math.sin(T)*Math.cos(M),b[x*3+1]=k*Math.cos(T)*.72,b[x*3+2]=k*Math.sin(T)*Math.sin(M)};for(const x of l){const{tierIdx:C,yMin:y,yMax:M,radius:T,rInner:k,lobes:z,count:Q}=x,ct=M-y,ft=Math.floor(Q*.52),zt=Math.floor(Q*.73),Ut=Math.floor(Q*.82),yt=Math.floor(Q*.92);for(let rt=0;rt<Q;rt++,h++){const K=Math.random()*Math.PI*2;let g=T,c=y,S=C,w=.5,I=.34;if(rt<ft){const N=Math.random(),q=.875+.125*Math.pow(Math.random(),.44),J=1+.008*Math.cos(K*z*3),nt=N>.93?(N-.93)*.25:0;g=(T-nt)*q*J,c=y+N*ct,S=C,w=.22+.78*((q-.875)/.125)*(.68+.32*N),I=.28+Math.random()*.34}else if(rt<zt){const N=Math.pow(Math.random(),.62);g=k+(T*.985-k)*N,c=M+(Math.random()-.5)*.032,S=C,w=.52+.48*N,I=.27+Math.random()*.31}else if(rt<Ut){const N=Math.cos(K*z*2),q=Math.random()*Math.PI*2,J=(.04+.014*N)*Math.sqrt(Math.random());g=T+.024+.018*N+Math.cos(q)*J,c=M+.016+.016*Math.sin(K*z*2)+Math.sin(q)*J,S=3,w=C*.5,I=.32+Math.random()*.32}else if(rt<yt){const N=Math.abs(Math.sin(K*(z*.5))),q=M-ct*.13-ct*.23*Math.pow(N,.86),J=Math.random()*Math.PI*2,nt=.035*Math.sqrt(Math.random());g=T+.042+Math.cos(J)*nt,c=q+Math.sin(J)*nt,S=3,w=C*.5,I=.32+Math.random()*.32}else{const N=Math.cos(K*z*2+.6),q=Math.random()*Math.PI*2,J=.042*Math.sqrt(Math.random());g=T+.038+.018*N+Math.cos(q)*J,c=y+.032+Math.sin(q)*J,S=3,w=C*.5,I=.32+Math.random()*.32}const X=R(c);u[h*3+0]=Math.cos(K)*g,u[h*3+1]=c,u[h*3+2]=Math.sin(K)*g,D(h),d[h*3+0]=S,d[h*3+1]=X,d[h*3+2]=w,f[h*3+0]=I,f[h*3+1]=Math.random()*Math.PI*2,f[h*3+2]=Math.min(.42,X*.42+Math.random()*.07)}}const L=x=>{const C=et.smoothstep(x,-1.32,-.92),y=et.smoothstep(x,.18,.54),M=et.smoothstep(x,1.48,1.76);let T=et.lerp(2.62,1.89,C);return T=et.lerp(T,1.24,y),T=et.lerp(T,.42,M),T},W=3.25,B=-2.74,O=1.72;for(let x=0;x<e;x++,h++){const C=x%2,y=Math.pow(Math.random(),.92),M=B+y*(O-B),k=y*Math.PI*2*W+C*Math.PI+(Math.random()+Math.random()-1)*.15,z=L(M),Q=Math.max(.18,z+(Math.random()+Math.random()-1)*.085),ct=M+(Math.random()+Math.random()-1)*.065;u[h*3+0]=Math.cos(k)*Q,u[h*3+1]=ct,u[h*3+2]=Math.sin(k)*Q,D(h),d[h*3+0]=4,d[h*3+1]=y,d[h*3+2]=C,f[h*3+0]=.36+Math.random()*.46,f[h*3+1]=Math.random()*Math.PI*2,f[h*3+2]=Math.min(.45,y*.36+.05)}let F=0;const ht=[];for(const x of l){const C=x.yMax-x.yMin;for(let y=0;y<x.lobes;y++){const M=y/x.lobes*Math.PI*2;ht.push({theta:M,r:x.radius+.068,y:x.yMax-C*.13})}}for(let x=0;x<o;x++,h++){let C=0,y=1,M=0;if(F<ht.length){const k=ht[F++];C=k.theta,y=k.r,M=k.y}else{const k=Math.random(),z=k<.46?l[0]:k<.8?l[1]:l[2];C=Math.random()*Math.PI*2,Math.random()<.78?(y=z.radius+.052+Math.random()*.025,M=z.yMin+.08+Math.random()*(z.yMax-z.yMin-.14)):(y=z.rInner+.12+Math.random()*(z.radius-z.rInner-.16),M=z.yMax+.028)}const T=R(M);u[h*3+0]=Math.cos(C)*y,u[h*3+1]=M,u[h*3+2]=Math.sin(C)*y,D(h),d[h*3+0]=5,d[h*3+1]=T,d[h*3+2]=Math.random(),f[h*3+0]=.76+Math.random()*.66,f[h*3+1]=Math.random()*Math.PI*2,f[h*3+2]=Math.min(.48,T*.36+.08)}for(let x=0;x<i;x++,h++){const C=x%3,M=[1.85,2.68,3.48][C]+(Math.random()+Math.random()-1)*.32,T=Math.random()*Math.PI*2,k=-2.95+(Math.random()-.5)*.045;u[h*3+0]=Math.cos(T)*M,u[h*3+1]=k,u[h*3+2]=Math.sin(T)*M,D(h),d[h*3+0]=6,d[h*3+1]=0,d[h*3+2]=C/2,f[h*3+0]=.28+Math.random()*.36,f[h*3+1]=Math.random()*Math.PI*2,f[h*3+2]=.03+Math.random()*.14}for(let x=0;x<r;x++,h++){const C=Math.random()*Math.PI*2,y=Math.cos(C*10),M=.15+.055*Math.random()+.018*y,T=1.66+Math.random()*.055;u[h*3+0]=Math.cos(C)*M,u[h*3+1]=T,u[h*3+2]=Math.sin(C)*M,D(h),d[h*3+0]=3,d[h*3+1]=R(T),d[h*3+2]=1,f[h*3+0]=.3+Math.random()*.3,f[h*3+1]=Math.random()*Math.PI*2,f[h*3+2]=.38+Math.random()*.06}const Y=1.65,It=2.95-Y;for(let x=0;x<n;x++,h++){const C=Math.random(),y=Math.random()*Math.PI*2,M=Y+C*It,T=C>.96?Math.sqrt(Math.random())*.13:.108+.026*Math.pow(Math.random(),.45),k=.5+.5*Math.sin(C*18-y*2);u[h*3+0]=Math.cos(y)*T,u[h*3+1]=M,u[h*3+2]=Math.sin(y)*T,D(h),d[h*3+0]=7,d[h*3+1]=C,d[h*3+2]=k,f[h*3+0]=.3+Math.random()*.28,f[h*3+1]=Math.random()*Math.PI*2,f[h*3+2]=.4+C*.15}const ut=new At;ut.setAttribute("position",new $(u,3)),ut.setAttribute("aScatter",new $(b,3)),ut.setAttribute("aColorMix",new $(d,3)),ut.setAttribute("aMeta",new $(f,3)),this.cakeUniforms={uTime:{value:0},uMorph:{value:0},uPixelRatio:{value:this.dpr},uCakeTier1:{value:this.liveColors.cakeTier1},uCakeTier2:{value:this.liveColors.cakeTier2},uCakeTier3:{value:this.liveColors.cakeTier3},uFrostingTip:{value:this.liveColors.frostingTip},uRibbonPrimary:{value:this.liveColors.ribbonPrimary},uRibbonSecondary:{value:this.liveColors.ribbonSecondary},uSprinkleA:{value:this.liveColors.sprinkleA},uSprinkleB:{value:this.liveColors.sprinkleB},uCandleBody:{value:this.liveColors.candleBody},uFlameGlow:{value:this.liveColors.flameGlow},uGroundRing:{value:this.liveColors.groundRing}};const St=new ot({uniforms:this.cakeUniforms,vertexShader:Yi,fragmentShader:Zi,transparent:!0,depthWrite:!1,blending:dt});this.cakePoints=new Ot(ut,St),this.cakeGroup.add(this.cakePoints)}_buildCandleCoreAndFlame(){this.candleWaxGroup=new Qt,this.candleWaxGroup.position.set(0,1.65,0);const t=new ue(.105,.112,1.29,20,1,!1);t.translate(0,1.29*.5,0),this.candleCoreMat=new Lt({color:new E("#fde68a"),transparent:!0,opacity:.045,depthWrite:!1,blending:dt});const e=new bt(t,this.candleCoreMat);this.candleWaxGroup.add(e);const o=new ue(.015,.02,.11,8);o.translate(0,1.29+.045,0),this.wickMat=new Lt({color:new E("#fb923c"),transparent:!0,opacity:.85});const i=new bt(o,this.wickMat);this.candleWaxGroup.add(i),this.candleWaxGroup.scale.setScalar(.001),this.cakeGroup.add(this.candleWaxGroup),this.candleFlame=ss(this.liveColors,this.dpr),this.candleFlame.group.position.set(0,3.03,0),this.candleFlame.group.scale.setScalar(.001),this._syncCandleAndSkyColors(),this.cakeGroup.add(this.candleFlame.group)}_buildConfettiField(){const t=this.isMobile?850:1300,e=new Float32Array(t*3),o=new Float32Array(t*3),i=new Float32Array(t*2);for(let l=0;l<t;l++){e[l*3+0]=(Math.random()-.5)*18.5,e[l*3+1]=(Math.random()-.5)*16,e[l*3+2]=(Math.random()-.5)*18.5;const m=.22+Math.random()*.44,u=l%2===0?1:-1;o[l*3+0]=m*u,o[l*3+1]=.16+Math.random()*.36,o[l*3+2]=Math.random()*Math.PI*2,i[l*2+0]=.24+Math.random()*.48,i[l*2+1]=Math.random()}const n=new At;n.setAttribute("position",new $(e,3)),n.setAttribute("aDrift",new $(o,3)),n.setAttribute("aStyle",new $(i,2)),this.confettiUniforms={uTime:{value:0},uPixelRatio:{value:this.dpr},uConfetti:{value:this.liveColors.confetti},uRibbonPrimary:{value:this.liveColors.ribbonPrimary},uSprinkleB:{value:this.liveColors.sprinkleB}};const r=new ot({uniforms:this.confettiUniforms,vertexShader:qi,fragmentShader:Ji,transparent:!0,depthWrite:!1,blending:dt});this.confettiPoints=new Ot(n,r),this.scene.add(this.confettiPoints)}_buildInteractiveFXPool(){this.trailPoolSize=420,this.wishPoolSize=380,this.fxTotal=this.trailPoolSize+this.wishPoolSize,this.trailCursor=0,this.fxPos=new Float32Array(this.fxTotal*3),this.fxVel=new Float32Array(this.fxTotal*3),this.fxLife=new Float32Array(this.fxTotal),this.fxDecay=new Float32Array(this.fxTotal),this.fxSizes=new Float32Array(this.fxTotal),this.fxColors=new Float32Array(this.fxTotal*3);const t=new At;this.fxPosAttr=new $(this.fxPos,3),this.fxLifeAttr=new $(this.fxLife,1),this.fxSizeAttr=new $(this.fxSizes,1),this.fxColorAttr=new $(this.fxColors,3),this.fxPosAttr.setUsage(Kt),this.fxLifeAttr.setUsage(Kt),this.fxColorAttr.setUsage(Kt),t.setAttribute("position",this.fxPosAttr),t.setAttribute("aLife",this.fxLifeAttr),t.setAttribute("aSize",this.fxSizeAttr),t.setAttribute("aColor",this.fxColorAttr);const e=new ot({uniforms:{uPixelRatio:{value:this.dpr}},vertexShader:ts,fragmentShader:es,transparent:!0,depthWrite:!1,blending:dt});this.fxPoints=new Ot(t,e),this.fxPoints.frustumCulled=!1,this.scene.add(this.fxPoints)}_spawnTrailAtClient(t,e){const o=t-this.lastTrailSpawnPos.x,i=e-this.lastTrailSpawnPos.y;if(o*o+i*i<36)return;this.lastTrailSpawnPos.x=t,this.lastTrailSpawnPos.y=e;const n=t/window.innerWidth*2-1,r=-(e/window.innerHeight)*2+1,m=new G(n,r,.5).unproject(this.camera).sub(this.camera.position).normalize(),u=Math.max(4.5,this.camera.position.length()*.72),b=this.camera.position.clone().addScaledVector(m,u),d=this.isMobile?2:3;for(let f=0;f<d;f++){const v=this.trailCursor;this.trailCursor=(this.trailCursor+1)%this.trailPoolSize,this.fxPos[v*3+0]=b.x+(Math.random()-.5)*.22,this.fxPos[v*3+1]=b.y+(Math.random()-.5)*.22,this.fxPos[v*3+2]=b.z+(Math.random()-.5)*.22,this.fxVel[v*3+0]=(Math.random()-.5)*.55,this.fxVel[v*3+1]=-.12+(Math.random()-.35)*.45,this.fxVel[v*3+2]=(Math.random()-.5)*.55,this.fxLife[v]=1,this.fxDecay[v]=.85+Math.random()*.55,this.fxSizes[v]=.5+Math.random()*.52;const _=Math.random()>.35?this.liveColors.ribbonPrimary:this.liveColors.frostingTip;this.fxColors[v*3+0]=_.r,this.fxColors[v*3+1]=_.g,this.fxColors[v*3+2]=_.b}this.fxPosAttr.needsUpdate=!0,this.fxLifeAttr.needsUpdate=!0,this.fxSizeAttr.needsUpdate=!0,this.fxColorAttr.needsUpdate=!0}triggerWishBurst(){if(!this.isLit&&!this.isLightingUp)return;this.wishPulse=1;const t=new G;this.candleFlame.hitMesh.getWorldPosition(t);const e=this.trailPoolSize;for(let o=0;o<this.wishPoolSize;o++){const i=e+o,n=Math.random()*Math.PI*2,r=.8+Math.pow(Math.random(),.72)*2.85,l=1.35+Math.pow(Math.random(),.65)*2.95;this.fxPos[i*3+0]=t.x+(Math.random()-.5)*.14,this.fxPos[i*3+1]=t.y+(Math.random()-.5)*.14,this.fxPos[i*3+2]=t.z+(Math.random()-.5)*.14,this.fxVel[i*3+0]=Math.cos(n)*r,this.fxVel[i*3+1]=l,this.fxVel[i*3+2]=Math.sin(n)*r,this.fxLife[i]=1,this.fxDecay[i]=.32+Math.random()*.34,this.fxSizes[i]=.62+Math.random()*.84;const m=Math.random(),u=m<.36?this.liveColors.flameGlow:m<.68?this.liveColors.ribbonPrimary:m<.86?this.liveColors.sprinkleA:this.liveColors.sprinkleB;this.fxColors[i*3+0]=u.r,this.fxColors[i*3+1]=u.g,this.fxColors[i*3+2]=u.b}this.fxPosAttr.needsUpdate=!0,this.fxLifeAttr.needsUpdate=!0,this.fxSizeAttr.needsUpdate=!0,this.fxColorAttr.needsUpdate=!0,typeof this.callbacks.onCandleWish=="function"&&this.callbacks.onCandleWish()}_updateFXParticles(t){let e=!1;for(let o=0;o<this.fxTotal;o++){if(this.fxLife[o]<=.001)continue;e=!0,this.fxLife[o]=Math.max(0,this.fxLife[o]-this.fxDecay[o]*t),o>=this.trailPoolSize?(this.fxVel[o*3+1]-=2.15*t,this.fxVel[o*3+0]*=1-.46*t,this.fxVel[o*3+2]*=1-.46*t):this.fxVel[o*3+1]-=.3*t,this.fxPos[o*3+0]+=this.fxVel[o*3+0]*t,this.fxPos[o*3+1]+=this.fxVel[o*3+1]*t,this.fxPos[o*3+2]+=this.fxVel[o*3+2]*t}e&&(this.fxPosAttr.needsUpdate=!0,this.fxLifeAttr.needsUpdate=!0)}_bindEvents(){this._onResize=this._onResize.bind(this),window.addEventListener("resize",this._onResize);const t=this.renderer.domElement;t.addEventListener("pointerdown",e=>{this.pointerDownPos={x:e.clientX,y:e.clientY,time:performance.now()},this._spawnTrailAtClient(e.clientX,e.clientY)},{passive:!0}),t.addEventListener("pointermove",e=>{if((!this.isMobile||e.buttons>0||e.pointerType==="touch")&&this._spawnTrailAtClient(e.clientX,e.clientY),!this.isMobile&&this.isLit){const o=this._checkCandleFlameHit(e.clientX,e.clientY);t.style.cursor=o?"pointer":"grab"}},{passive:!0}),t.addEventListener("pointerup",e=>{if(!this.isLit)return;const o=performance.now()-this.pointerDownPos.time,i=e.clientX-this.pointerDownPos.x,n=e.clientY-this.pointerDownPos.y;o<340&&i*i+n*n<225&&this._checkCandleFlameHit(e.clientX,e.clientY)&&this.triggerWishBurst()},{passive:!0})}_checkCandleFlameHit(t,e){const o=new A(t/window.innerWidth*2-1,-(e/window.innerHeight)*2+1);if(this.raycaster.setFromCamera(o,this.camera),this.raycaster.intersectObject(this.candleFlame.hitMesh,!1).length>0)return!0;const n=new G;if(this.candleFlame.hitMesh.getWorldPosition(n),n.project(this.camera),n.z<1){const r=(n.x*.5+.5)*window.innerWidth,l=(-n.y*.5+.5)*window.innerHeight;if((t-r)*(t-r)+(e-l)*(e-l)<=2500)return!0}return!1}_onResize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix();const o=this._computeIdealCameraDistance(),i=this.camera.position.clone().sub(this.controls.target).normalize();i.lengthSq()>.001&&this.camera.position.copy(this.controls.target).addScaledVector(i,o),this.renderer.setSize(t,e),this.composer.setSize(t,e),this.bloomPass.setSize(t,e)}setTheme(t,e=!1){this.currentTheme=Ht(t),this.targetColors=this._extractThreeColors(this.currentTheme),e&&(Object.keys(this.liveColors).forEach(o=>{this.liveColors[o].copy(this.targetColors[o])}),this._syncCandleAndSkyColors())}_syncCandleAndSkyColors(){this.candleCoreMat.color.copy(this.liveColors.candleBody),this.wickMat.color.copy(this.liveColors.flameGlow),this.candleFlame.innerCoreMat.color.copy(this.liveColors.flameCore).multiplyScalar(1.24),this.candleFlame.haloMat.color.copy(this.liveColors.flameGlow),this.renderer.setClearColor(this.liveColors.bgTop,1)}startLightUp(t){this.isLightingUp=!0,this.isLit=!1,this.morphProgress=0,this.lightUpStart=this.clock.getElapsedTime(),this._onFormedOnce=t}resetToPrelude(){this.isLightingUp=!1,this.isLit=!1,this.morphProgress=0,this._onFormedOnce=null,this.cakeUniforms.uMorph.value=0,this.candleWaxGroup.scale.setScalar(.001),this.candleFlame.group.scale.setScalar(.001),this.candleFlame.flameUniforms.uOpacity.value=0,this.candleFlame.flameSparkUniforms.uAppear.value=0}showFormedImmediately(){this.isLightingUp=!1,this.isLit=!0,this.morphProgress=1,this._onFormedOnce=null,this.cakeUniforms.uMorph.value=1,this.candleWaxGroup.scale.setScalar(1),this.candleFlame.group.scale.setScalar(1),this.candleFlame.flameUniforms.uOpacity.value=.9,this.candleFlame.flameSparkUniforms.uAppear.value=1}_animate(){this._rafId=requestAnimationFrame(this._animate);const t=Math.min(.05,this.clock.getDelta()),e=this.clock.getElapsedTime(),o=Math.min(1,t*4.5);let i=!1;for(const d of Object.keys(this.liveColors)){const f=this.liveColors[d],v=this.targetColors[d];(Math.abs(f.r-v.r)>.001||Math.abs(f.g-v.g)>.001||Math.abs(f.b-v.b)>.001)&&(f.lerp(v,o),i=!0)}if(i&&this._syncCandleAndSkyColors(),this.isLightingUp){const d=Math.min(1,(e-this.lightUpStart)/this.lightUpDuration);if(this.morphProgress=d,this.cakeUniforms.uMorph.value=d,d>=1&&(this.isLightingUp=!1,this.isLit=!0,this.wishPulse=.58,typeof this._onFormedOnce=="function")){const f=this._onFormedOnce;this._onFormedOnce=null,f()}}this.wishPulse>0&&(this.wishPulse=Math.max(0,this.wishPulse-t*1.45));const n=et.smoothstep(this.morphProgress,.48,.88);this.candleWaxGroup.scale.set(Math.max(.001,n),Math.max(.001,n),Math.max(.001,n));const r=et.smoothstep(this.morphProgress,.6,1),l=1+.065*Math.sin(e*8.4)+.035*Math.sin(e*14.9+1.1)+this.wishPulse*.34,m=1-.032*Math.sin(e*8.4)+.024*Math.cos(e*11.7)+this.wishPulse*.22,u=Math.max(.001,r*m),b=Math.max(.001,r*l);this.candleFlame.group.scale.set(u,b,u),this.candleFlame.group.rotation.z=Math.sin(e*3.7)*.055+Math.sin(e*7.9)*.025,this.candleFlame.group.rotation.x=Math.cos(e*3.2)*.045+Math.cos(e*6.8)*.02,this.candleFlame.flameUniforms.uTime.value=e,this.candleFlame.flameUniforms.uWishPulse.value=this.wishPulse,this.candleFlame.flameUniforms.uOpacity.value=.9*r,this.candleFlame.flameSparkUniforms.uTime.value=e,this.candleFlame.flameSparkUniforms.uAppear.value=r,this.candleFlame.haloSprite.scale.setScalar(1.26+.15*Math.sin(e*5.6)+.06*Math.cos(e*11.3)+this.wishPulse*.82),this.candleFlame.haloMat.opacity=(.35+.1*Math.sin(e*5.2)+this.wishPulse*.18)*r,this.cakeUniforms.uTime.value=e,this.confettiUniforms.uTime.value=e,this._updateFXParticles(t),this.controls.update(),this.composer.render()}}const se=hi();let p=Ee(window.location.hash);p.lang=p.lang==="en"?"en":"zh";p.photo=typeof p.photo=="string"?p.photo.trim():"";const as=document.getElementById("canvas-container"),Mt=document.getElementById("prelude-overlay"),ns=document.getElementById("prelude-eyebrow"),rs=document.getElementById("prelude-to-prefix"),ls=document.getElementById("prelude-to-name"),hs=document.getElementById("prelude-hint"),_t=document.getElementById("buy-btn"),we=document.getElementById("buy-btn-text"),Tt=document.getElementById("music-btn"),mt=document.getElementById("candle-wish-hint"),cs=document.getElementById("candle-wish-text"),vt=document.getElementById("envelope-btn"),ds=document.getElementById("envelope-label"),Vt=document.getElementById("card-backdrop"),us=document.getElementById("card-crest-text"),ps=document.getElementById("card-salutation-to"),ms=document.getElementById("card-to-text"),fs=document.getElementById("card-scroll-viewport"),st=document.getElementById("card-photo-window"),H=document.getElementById("card-photo-img"),$t=document.getElementById("card-body"),Et=document.getElementById("card-footer"),gs=document.getElementById("card-from-row"),bs=document.getElementById("card-date-row"),vs=document.getElementById("collapse-card-btn"),ys=document.getElementById("collapse-card-text"),xe=document.getElementById("card-buy-link"),Ce=document.getElementById("card-buy-text"),oe=document.getElementById("photo-lightbox"),ke=document.getElementById("photo-lightbox-img"),ws=document.getElementById("photo-lightbox-close"),xs=document.getElementById("editor-root"),V=new yi;V.setSong(p.song);let Me=null;function Cs(){mt&&(mt.classList.add("wish-glow-pulse"),clearTimeout(Me),Me=setTimeout(()=>{mt.classList.remove("wish-glow-pulse")},1150))}const gt=new os(as,p.theme,{onCandleWish:()=>{V.playWishSparkle(),Cs()}});let it=!1,Dt=!1,Yt=!1;function ae(a){return a==="en"?lt:j}function ne(a){return pe[a==="en"?"en":"zh"]||pe.zh}function Zt(a){const t=Ht(a),e=document.documentElement.style;e.setProperty("--bg-top",t.bgTop),e.setProperty("--bg-mid",t.bgMid),e.setProperty("--bg-bottom",t.bgBottom),e.setProperty("--bg-radial",t.bgRadial),e.setProperty("--ui-accent",t.uiAccent),e.setProperty("--ui-accent-bright",t.uiAccentBright),e.setProperty("--ui-border",t.uiBorder),e.setProperty("--ui-border-soft",t.uiBorderSoft),e.setProperty("--ui-card-bg",t.uiCardBg),e.setProperty("--ui-glow",t.uiGlow);const o=document.querySelector('meta[name="theme-color"]');o&&o.setAttribute("content",t.bgTop)}function Le(a){const t=typeof a.photo=="string"?a.photo.trim():"",e=ne(a.lang);if(H.alt=e.viewPhotoAlt,ke.alt=e.viewPhotoAlt,st.setAttribute("aria-label",e.viewPhotoAlt),!t){st.style.display="none",H.dataset.activeSrc="",H.dataset.loadFailed="0",H.removeAttribute("src"),Dt&&Ft();return}H.dataset.activeSrc!==t?(H.dataset.activeSrc=t,H.dataset.loadFailed="0",st.style.display="",H.onload=()=>{H.dataset.activeSrc===t&&(H.dataset.loadFailed="0",st.style.display="")},H.onerror=()=>{H.dataset.activeSrc===t&&(H.dataset.loadFailed="1",st.style.display="none")},H.src=t):H.dataset.loadFailed!=="1"&&(st.style.display="")}function re(a){const t=a||(p&&p.photo?p.photo.trim():"");t&&(!a&&H.dataset.loadFailed==="1"||(ke.src=t,oe.classList.remove("hidden"),Dt=!0))}function Ft(){Dt=!1,oe.classList.add("hidden")}st.addEventListener("click",()=>{re()});st.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),re())});oe.addEventListener("click",()=>{Ft()});ws.addEventListener("click",a=>{a.stopPropagation(),Ft()});function pt(a,t=!1){const e=a.lang==="en"?"en":"zh",o=ne(e),i=ae(e),n=a.to&&a.to.trim()||i.to;document.documentElement.lang=e==="en"?"en":"zh-CN",Mt.setAttribute("aria-label",o.preludeHint),ns.textContent=o.eyebrow,rs.textContent=o.preludeToPrefix,ls.textContent=n,hs.textContent=o.preludeHint,we&&(we.textContent=o.createOwnCard),_t&&_t.setAttribute("aria-label",o.createOwnCard),cs.textContent=o.candleWishHint;const r=e==="en"?"Toggle Background Music":"切换背景音乐";Tt.setAttribute("aria-label",r),Tt.setAttribute("title",r),vt.setAttribute("aria-label",o.openEnvelope),ds.textContent=o.openEnvelope,us.textContent=o.cardCrest,ps.textContent=o.salutationTo,ms.textContent=n,ys.textContent=o.collapseCard,Ce&&(Ce.textContent=o.createOwnCard),document.title=e==="en"?`To ${n} | Happy Birthday`:`To ${n} | 生日快乐`,Le(a),t&&Re(a)}function Re(a){const t=a.lang==="en"?"en":"zh",e=ne(t),o=ae(t);$t.innerHTML="";const n=(typeof a.message=="string"&&a.message.trim()?a.message:o.message).split(`
`),r=a.photo&&H.dataset.loadFailed!=="1"?180:110;let l=0;n.forEach(u=>{if(u.trim()){const d=document.createElement("p");d.className="card-line",d.style.setProperty("--delay",`${r+l*125}ms`),d.textContent=u,$t.appendChild(d),l++}else{const d=document.createElement("div");d.className="card-spacer",$t.appendChild(d)}});const m=Math.min(1800,r+60+l*125);Et.style.setProperty("--footer-delay",`${m}ms`),Et.style.animation="none",Et.offsetWidth,Et.style.animation="",gs.textContent=a.from?`${e.fromPrefix}  ${a.from}`:"",bs.textContent=a.date||"",Et.style.display=a.from||a.date?"block":"none"}function De(a=!0){it=!0,a&&V.playEnvelopeChime(),vt.classList.add("hidden"),mt.classList.add("hidden"),Le(p),st.style.display!=="none"&&(st.style.animation="none",st.offsetWidth,st.style.animation=""),Re(p),Vt.classList.remove("hidden"),fs.scrollTop=0,typeof window.__syncStudioPreviewBtn=="function"&&window.__syncStudioPreviewBtn()}function Rt(){it=!1,Dt&&Ft(),Vt.classList.add("hidden"),gt.isLit&&(vt.classList.remove("hidden"),mt.classList.remove("hidden")),typeof window.__syncStudioPreviewBtn=="function"&&window.__syncStudioPreviewBtn()}function Fe(){Yt||(Yt=!0,Mt.classList.add("fade-out"),Tt.classList.remove("hidden"),V.unlock(),V.playLightUpChime(),V.isMuted||V.start(1.15),gt.startLightUp(()=>{!se&&_t&&_t.classList.remove("hidden"),it||(mt.classList.remove("hidden"),vt.classList.remove("hidden"))}))}Zt(p.theme);pt(p,!1);Mt.addEventListener("click",Fe);Mt.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),Fe())});Tt.addEventListener("click",a=>{a.stopPropagation();const t=V.toggleMute();Tt.classList.toggle("muted",t)});vt.addEventListener("click",()=>{De(!0)});vs.addEventListener("click",()=>{Rt()});Vt.addEventListener("click",a=>{a.target===Vt&&Rt()});document.addEventListener("keydown",a=>{a.key==="Escape"&&(Dt?Ft():it&&Rt())});window.addEventListener("hashchange",()=>{se||(p=Ee(window.location.hash),p.lang=p.lang==="en"?"en":"zh",p.photo=typeof p.photo=="string"?p.photo.trim():"",Zt(p.theme),gt.setTheme(p.theme,!1),V.setSong(p.song,!0),pt(p,it))});async function _e(a){if(navigator.clipboard&&window.isSecureContext)try{return await navigator.clipboard.writeText(a),!0}catch{}const t=document.createElement("textarea");t.value=a,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();let e=!1;try{e=document.execCommand("copy")}catch{e=!1}return document.body.removeChild(t),e}function tt(a){return String(a||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const Ms={zh:{reopenPill:"✦ 返回制卡工作台",panelTitle:"✦ 生日贺卡私密定制台",panelSub:"分享链接已加密防剧透，收卡端自动隐藏此面板",hideBtn:"纯看画面",langLabel:"贺卡界面语言 | Card Language",toLabel:"寿星称呼 (To)",toPlaceholder:"例如：阿林 / 最爱的敏敏",msgLabel:"自定义祝福文案",msgHint:"可自由撰写，或点击灵感一键填入",msgPlaceholder:"写下你想对寿星说的专属生日心里话...",photoLabel:"生日照片窗口 (选填)",photoHint:"嵌入金色相框，点击可放大",uploadBtn:"上传本地照片",uploadingBtn:"正在优化压缩照片...",photoReadyTitle:"已嵌入生日照片",photoReadyDataSub:"本地照片已智能压缩，点击缩略图可放大预览",photoReadyUrlSub:"外部图片链接已生效，点击缩略图可放大预览",photoBrokenSub:"图片链接无法加载，请检查图片地址",clearPhotoBtn:"移除照片",urlPlaceholder:"或粘贴图片链接 https://...",fromLabel:"你的落款 (From)",fromPlaceholder:"你的名字",dateLabel:"纪念日期 / 祝词",datePlaceholder:"Happy Birthday / 2026.08.18",themeLabel:"蛋糕粒子配色主题",songLabel:"水晶八音盒曲目",songHint:"点击即可试听",rehearseBtn:"演练点亮开场",previewOpenBtn:"预览信笺展开",previewCloseBtn:"收起信笺预览",generateBtn:"生成并复制专属加密链接",copiedHead:"✓ 已复制加密防剧透生日链接",charUnit:"字符",openSimLink:"在新标签页模拟朋友收卡视角 ↗",savedTitle:"本地已定制记录",savedHint:"仅保存在当前浏览器",savedEmpty:"暂无记录，点击上方生成按钮后将自动保存在这里",actEdit:"编辑",actCopy:"复制链接",actDelAria:"删除",photoBadge:"含照片",toastRehearse:"点击屏幕中央即可演练朋友视角的点亮烛光仪式",toastPhotoAdded:"照片已嵌入生日信笺相框",toastPhotoFailed:"照片读取失败，请更换一张图片重试",toastPhotoCleared:"已移除信笺照片",toastLoaded:a=>`已载入「${a}」的生日贺卡`,toastCopiedItem:a=>`已复制发给「${a}」的专属链接`,toastGenerated:a=>`已复制发给「${a}」的专属加密生日链接！`},en:{reopenPill:"✦ Back to Creator Studio",panelTitle:"✦ Birthday Card Creator Studio",panelSub:"Encrypted spoiler-free link | Studio hidden for recipients",hideBtn:"View Scene",langLabel:"Card Language | 贺卡界面语言",toLabel:"Recipient Name (To)",toPlaceholder:"e.g. Emma / My Best Friend",msgLabel:"Custom Birthday Message",msgHint:"Write freely or tap an inspiration chip",msgPlaceholder:"Write your personal birthday wishes from the heart...",photoLabel:"Birthday Photo Window (Optional)",photoHint:"Golden frame inside card | Tap to zoom",uploadBtn:"Upload Local Photo",uploadingBtn:"Optimizing photo...",photoReadyTitle:"Photo Ready in Card",photoReadyDataSub:"Compressed for encrypted link | Tap thumb to zoom",photoReadyUrlSub:"External image URL active | Tap thumb to zoom",photoBrokenSub:"Image URL failed to load, please verify link",clearPhotoBtn:"Remove",urlPlaceholder:"Or paste image URL https://...",fromLabel:"Your Signature (From)",fromPlaceholder:"Your Name",dateLabel:"Date / Subtitle",datePlaceholder:"Happy Birthday / Oct 18, 2026",themeLabel:"3D Cake Particle Palette",songLabel:"Crystal Music Box Melody",songHint:"Click to preview",rehearseBtn:"Rehearse Intro",previewOpenBtn:"Preview Card",previewCloseBtn:"Close Card Preview",generateBtn:"Generate & Copy Encrypted Link",copiedHead:"✓ Encrypted Birthday Link Copied",charUnit:"chars",openSimLink:"Open Recipient View in New Tab ↗",savedTitle:"Saved Cards History",savedHint:"Stored locally in this browser",savedEmpty:"No saved cards yet. Generate a link above to save it here.",actEdit:"Edit",actCopy:"Copy URL",actDelAria:"Delete",photoBadge:"Photo",toastRehearse:"Tap center screen to rehearse the candle-lighting ceremony",toastPhotoAdded:"Photo embedded into the birthday card window",toastPhotoFailed:"Could not process image file, please try another image",toastPhotoCleared:"Photo removed from card",toastLoaded:a=>`Loaded birthday card for "${a}"`,toastCopiedItem:a=>`Copied share link for "${a}"`,toastGenerated:a=>`Encrypted birthday link for "${a}" copied!`}};function _s(){_t&&(_t.style.display="none"),xe&&(xe.style.display="none"),Yt=!0,Mt.classList.add("fade-out"),Tt.classList.remove("hidden"),mt.classList.remove("hidden"),vt.classList.remove("hidden"),gt.showFormedImmediately(),document.body.classList.add("studio-open"),xs.innerHTML=`
    <button id="studio-reopen-btn" class="studio-reopen-pill hidden" type="button">
      ✦ 返回制卡工作台
    </button>

    <div id="studio-toast" class="studio-toast" role="status"></div>

    <aside id="studio-panel" class="studio-panel" aria-label="Birthday Card Creator Studio">
      <div class="studio-header">
        <div class="studio-title-wrap">
          <h3 id="st-panel-title">✦ 生日贺卡私密定制台</h3>
          <p id="st-panel-sub">分享链接已加密防剧透，收卡端自动隐藏此面板</p>
        </div>
        <button id="studio-minimize-btn" class="studio-hide-btn" type="button">纯看画面</button>
      </div>

      <div class="studio-scroll">
        <!-- Bilingual Language Segmented Switch -->
        <div class="studio-field">
          <div class="studio-label">
            <span id="st-lang-label">贺卡界面语言 | Card Language</span>
          </div>
          <div id="lang-toggle" class="lang-segmented" role="group" aria-label="Card Language">
            <button id="lang-btn-zh" class="lang-seg-btn" type="button" data-lang="zh">
              中文
            </button>
            <button id="lang-btn-en" class="lang-seg-btn" type="button" data-lang="en">
              English
            </button>
          </div>
        </div>

        <!-- Recipient Name -->
        <div class="studio-field">
          <label class="studio-label" for="inp-to">
            <span id="st-to-label">寿星称呼 (To)</span>
          </label>
          <input
            id="inp-to"
            class="studio-input"
            type="text"
            maxlength="40"
            placeholder="例如：阿林 / 最爱的敏敏"
          />
        </div>

        <!-- Custom Message + Bilingual Inspiration Chips -->
        <div class="studio-field">
          <label class="studio-label" for="inp-msg">
            <span id="st-msg-label">自定义祝福文案</span>
            <span id="st-msg-hint" class="studio-label-hint">可自由撰写，或点击灵感一键填入</span>
          </label>
          <div id="template-chips" class="template-chips"></div>
          <textarea
            id="inp-msg"
            class="studio-textarea"
            maxlength="1000"
            placeholder="写下你想对寿星说的专属生日心里话..."
          ></textarea>
        </div>

        <!-- Photo Window Upload & URL Settings -->
        <div class="studio-field">
          <div class="studio-label">
            <span id="st-photo-label">生日照片窗口 (选填)</span>
            <span id="st-photo-hint" class="studio-label-hint">嵌入金色相框，点击可放大</span>
          </div>
          <div class="photo-studio-box">
            <input
              id="inp-photo-file"
              class="sr-only-file"
              type="file"
              accept="image/*"
            />
            <div class="photo-upload-row">
              <label for="inp-photo-file" id="btn-upload-photo" class="photo-upload-btn">
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
                  <rect
                    x="2.2"
                    y="3.5"
                    width="15.6"
                    height="13"
                    rx="2.4"
                    stroke="currentColor"
                    stroke-width="1.4"
                  />
                  <circle cx="7.2" cy="8.2" r="1.5" fill="currentColor" />
                  <path
                    d="M3.5 14.5L8.2 10.2L11.6 13.2L14 11L16.8 14.5"
                    stroke="currentColor"
                    stroke-width="1.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span id="st-upload-btn-text">上传本地照片</span>
              </label>
            </div>

            <div id="studio-photo-preview-wrap" class="studio-photo-preview is-hidden">
              <img
                id="studio-photo-thumb"
                class="studio-photo-thumb"
                alt="Photo preview"
              />
              <div class="studio-photo-meta">
                <strong id="studio-photo-status">已嵌入生日照片</strong>
                <span id="studio-photo-detail">本地照片已智能压缩，点击缩略图可放大预览</span>
              </div>
              <button id="btn-clear-photo" class="photo-clear-btn" type="button">
                移除照片
              </button>
            </div>

            <input
              id="inp-photo-url"
              class="studio-input photo-url-input"
              type="url"
              placeholder="或粘贴图片链接 https://..."
            />
          </div>
        </div>

        <!-- From & Date -->
        <div class="studio-field studio-row-2">
          <div>
            <label id="st-from-label" class="studio-label" for="inp-from">你的落款 (From)</label>
            <input
              id="inp-from"
              class="studio-input"
              type="text"
              maxlength="40"
              placeholder="你的名字"
            />
          </div>
          <div>
            <label id="st-date-label" class="studio-label" for="inp-date">纪念日期 / 祝词</label>
            <input
              id="inp-date"
              class="studio-input"
              type="text"
              maxlength="28"
              placeholder="Happy Birthday"
            />
          </div>
        </div>

        <!-- 4 Theme Swatches -->
        <div class="studio-field">
          <div class="studio-label">
            <span id="st-theme-label">蛋糕粒子配色主题</span>
          </div>
          <div id="theme-grid" class="theme-grid"></div>
        </div>

        <!-- 3 Crystal Music Box Songs -->
        <div class="studio-field">
          <div class="studio-label">
            <span id="st-song-label">水晶八音盒曲目</span>
            <span id="st-song-hint" class="studio-label-hint">点击即可试听</span>
          </div>
          <div id="song-list" class="song-list"></div>
        </div>

        <!-- Rehearse & Card Preview Buttons -->
        <div class="studio-preview-bar">
          <button id="btn-rehearse-prelude" class="studio-sec-btn" type="button">
            演练点亮开场
          </button>
          <button id="btn-toggle-card-preview" class="studio-sec-btn" type="button">
            预览信笺展开
          </button>
        </div>

        <!-- Generate Encrypted Link -->
        <button id="btn-generate-copy" class="studio-primary-btn" type="button">
          生成并复制专属加密链接
        </button>

        <div id="share-result-box" class="share-result-box hidden">
          <div class="share-result-head">
            <span id="st-copied-head">✓ 已复制加密防剧透生日链接</span>
            <span id="share-len-badge"></span>
          </div>
          <input id="share-url-input" class="share-url-preview" type="text" readonly />
          <a id="share-open-link" class="share-open-link" href="#" target="_blank" rel="noopener">
            在新标签页模拟朋友收卡视角 ↗
          </a>
        </div>

        <div class="saved-section">
          <div class="studio-label">
            <span id="st-saved-title">本地已定制记录</span>
            <span id="st-saved-hint" class="studio-label-hint">仅保存在当前浏览器</span>
          </div>
          <div id="saved-list" class="saved-list"></div>
        </div>
      </div>
    </aside>
  `;const a=document.getElementById("studio-panel"),t=document.getElementById("studio-reopen-btn"),e=document.getElementById("studio-minimize-btn"),o=document.getElementById("studio-toast"),i=document.getElementById("lang-btn-zh"),n=document.getElementById("lang-btn-en"),r=document.getElementById("inp-to"),l=document.getElementById("inp-msg"),m=document.getElementById("inp-from"),u=document.getElementById("inp-date"),b=document.getElementById("template-chips"),d=document.getElementById("inp-photo-file"),f=document.getElementById("st-upload-btn-text"),v=document.getElementById("studio-photo-preview-wrap"),_=document.getElementById("studio-photo-thumb"),R=document.getElementById("studio-photo-status"),h=document.getElementById("studio-photo-detail"),D=document.getElementById("btn-clear-photo"),L=document.getElementById("inp-photo-url"),W=document.getElementById("theme-grid"),B=document.getElementById("song-list"),O=document.getElementById("btn-rehearse-prelude"),F=document.getElementById("btn-toggle-card-preview"),ht=document.getElementById("btn-generate-copy"),Y=document.getElementById("share-result-box"),at=document.getElementById("share-url-input"),It=document.getElementById("share-len-badge"),ut=document.getElementById("share-open-link"),St=document.getElementById("saved-list");let x=!1,C=null;function y(){return Ms[p.lang==="en"?"en":"zh"]}function M(g){o.textContent=g,o.classList.add("show"),clearTimeout(C),C=setTimeout(()=>o.classList.remove("show"),2500)}function T(){const g=y();F.textContent=it?g.previewCloseBtn:g.previewOpenBtn}window.__syncStudioPreviewBtn=T;function k(){const g=p.lang==="en"?"en":"zh",c=y();i.classList.toggle("active",g==="zh"),n.classList.toggle("active",g==="en"),i.setAttribute("aria-pressed",String(g==="zh")),n.setAttribute("aria-pressed",String(g==="en")),t.textContent=c.reopenPill,document.getElementById("st-panel-title").textContent=c.panelTitle,document.getElementById("st-panel-sub").textContent=c.panelSub,e.textContent=c.hideBtn,document.getElementById("st-lang-label").textContent=c.langLabel,document.getElementById("st-to-label").textContent=c.toLabel,r.placeholder=c.toPlaceholder,document.getElementById("st-msg-label").textContent=c.msgLabel,document.getElementById("st-msg-hint").textContent=c.msgHint,l.placeholder=c.msgPlaceholder,document.getElementById("st-photo-label").textContent=c.photoLabel,document.getElementById("st-photo-hint").textContent=c.photoHint,f.textContent=x?c.uploadingBtn:c.uploadBtn,D.textContent=c.clearPhotoBtn,L.placeholder=c.urlPlaceholder,document.getElementById("st-from-label").textContent=c.fromLabel,m.placeholder=c.fromPlaceholder,document.getElementById("st-date-label").textContent=c.dateLabel,u.placeholder=c.datePlaceholder,document.getElementById("st-theme-label").textContent=c.themeLabel,document.getElementById("st-song-label").textContent=c.songLabel,document.getElementById("st-song-hint").textContent=c.songHint,O.textContent=c.rehearseBtn,T(),ht.textContent=c.generateBtn,document.getElementById("st-copied-head").textContent=c.copiedHead,ut.textContent=c.openSimLink,at.value&&(It.textContent=`${at.value.length} ${c.charUnit}`),document.getElementById("st-saved-title").textContent=c.savedTitle,document.getElementById("st-saved-hint").textContent=c.savedHint}function z(){const g=p.lang==="en"?"en":"zh",c=me[g]||me.zh;b.innerHTML="",c.forEach(S=>{const w=document.createElement("button");w.type="button",w.className="template-chip",w.textContent=S.label,w.addEventListener("click",()=>{l.value=S.message,yt()}),b.appendChild(w)})}function Q(){const g=p.lang==="en";W.innerHTML="",Jt.forEach(c=>{const S=qt[c],w=g?S.nameEn:S.nameZh,I=g?S.subtitleEn:S.subtitleZh,X=document.createElement("button");X.type="button",X.className=`theme-option ${p.theme===c?"active":""}`,X.innerHTML=`
        <span
          class="theme-swatch"
          style="background: linear-gradient(135deg, ${S.swatch[0]} 0%, ${S.swatch[1]} 100%)"
        ></span>
        <span class="theme-meta">
          <strong>${tt(w)}</strong>
          <span>${tt(I)}</span>
        </span>
      `,X.addEventListener("click",()=>{p.theme=c,Zt(c),gt.setTheme(c,!1),Q()}),W.appendChild(X)})}function ct(){const g=p.lang==="en";B.innerHTML="",pi.forEach(c=>{const S=g?c.nameEn:c.nameZh,w=g?c.subtitleEn:c.subtitleZh,I=document.createElement("button");I.type="button",I.className=`song-option ${p.song===c.id?"active":""}`,I.innerHTML=`
        <span>♪ ${tt(S)}</span>
        <small>${tt(w)}</small>
      `,I.addEventListener("click",()=>{p.song=c.id,V.unlock(),V.setSong(c.id,!0),!V.isPlaying&&!V.isMuted&&V.start(.05),ct()}),B.appendChild(I)})}function ft(){const g=y(),c=typeof p.photo=="string"?p.photo.trim():"";if(!c){v.classList.add("is-hidden"),_.dataset.activeSrc="",_.removeAttribute("src");return}if(v.classList.remove("is-hidden"),R.textContent=g.photoReadyTitle,c.startsWith("data:image/")){const w=Math.max(1,Math.round(c.length*.75/1024));h.textContent=`${w} KB | ${g.photoReadyDataSub}`}else h.textContent=g.photoReadyUrlSub;_.dataset.activeSrc!==c&&(_.dataset.activeSrc=c,_.onload=()=>{_.dataset.activeSrc===c&&(R.textContent=y().photoReadyTitle)},_.onerror=()=>{_.dataset.activeSrc===c&&(h.textContent=y().photoBrokenSub)},_.src=c)}_.addEventListener("click",()=>{p.photo&&re(p.photo)});function zt(g){const c=g==="en"?"en":"zh";if(p.lang===c)return;const S=c==="en"?j:lt,w=c==="en"?lt:j,I=r.value.trim();(!I||I===S.to)&&(r.value=w.to);const X=l.value.trim();(!X||X===S.message.trim())&&(l.value=w.message),m.value.trim()===S.from&&(m.value=w.from),p.lang=c,k(),z(),Q(),ct(),ft(),K(),yt()}i.addEventListener("click",()=>zt("zh")),n.addEventListener("click",()=>zt("en"));function Ut(){r.value=p.to||"",l.value=p.message||"",m.value=p.from||"",u.value=p.date||"";const g=p.photo||"";L.value=g&&!g.startsWith("data:image/")?g:"",k(),z(),Q(),ct(),ft()}function yt(){const g=ae(p.lang);p.to=r.value.trim()||g.to,p.message=l.value.trim()?l.value:g.message,p.from=m.value.trim(),p.date=u.value.trim(),pt(p,it)}[r,l,m,u].forEach(g=>{g.addEventListener("input",yt)}),d.addEventListener("change",async()=>{const g=d.files&&d.files[0];if(g){x=!0,f.textContent=y().uploadingBtn;try{const c=await ci(g);p.photo=c,L.value="",ft(),pt(p,it),M(y().toastPhotoAdded)}catch{M(y().toastPhotoFailed)}finally{x=!1,d.value="",f.textContent=y().uploadBtn}}}),L.addEventListener("input",()=>{p.photo=L.value.trim(),ft(),pt(p,it)}),D.addEventListener("click",()=>{p.photo="",L.value="",d.value="",ft(),pt(p,it),M(y().toastPhotoCleared)});function rt(g){a.classList.toggle("minimized",g),t.classList.toggle("hidden",!g),document.body.classList.toggle("studio-open",!g)}e.addEventListener("click",()=>rt(!0)),t.addEventListener("click",()=>rt(!1)),F.addEventListener("click",()=>{it?Rt():De(!0)}),O.addEventListener("click",()=>{Rt(),rt(!0),vt.classList.add("hidden"),mt.classList.add("hidden"),Yt=!1,gt.resetToPrelude(),pt(p,!1),Mt.classList.remove("fade-out"),M(y().toastRehearse)});function K(){const g=y(),c=p.lang==="en",S=te();if(!S.length){St.innerHTML=`<div style="font-size:12px;color:rgba(255,255,255,0.44);padding:6px 0;">${tt(g.savedEmpty)}</div>`;return}St.innerHTML="",S.forEach(w=>{const I=Ht(w.theme),X=c?I.nameEn:I.nameZh,N=w.lang==="en"?"EN":"ZH",q=w.photo?` | ${g.photoBadge}`:"",J=w.createdAt?` | ${w.createdAt}`:"",nt=document.createElement("div");nt.className="saved-item",nt.innerHTML=`
        <div class="saved-info">
          <strong>To ${tt(w.to)}</strong>
          <span>[${N}] ${tt(X)}${tt(q)}${tt(J)}</span>
        </div>
        <div class="saved-actions">
          <button class="saved-mini-btn act-load" type="button">${tt(g.actEdit)}</button>
          <button class="saved-mini-btn act-copy" type="button">${tt(g.actCopy)}</button>
          <button class="saved-mini-btn act-del" type="button" aria-label="${tt(g.actDelAria)}">×</button>
        </div>
      `,nt.querySelector(".act-load").addEventListener("click",()=>{p={lang:w.lang==="en"?"en":"zh",to:w.to,message:w.message,from:w.from,date:w.date,theme:w.theme||"champagne",song:Number.isInteger(w.song)?w.song:0,photo:w.photo||""},Zt(p.theme),gt.setTheme(p.theme,!1),V.setSong(p.song,!0),Ut(),pt(p,it),K(),M(y().toastLoaded(w.to))}),nt.querySelector(".act-copy").addEventListener("click",async()=>{const le=fe(w);await _e(le),M(y().toastCopiedItem(w.to))}),nt.querySelector(".act-del").addEventListener("click",()=>{ui(w.id),K()}),St.appendChild(nt)})}ht.addEventListener("click",async()=>{yt();const g=fe(p);await _e(g);const c=y();Y.classList.remove("hidden"),at.value=g,It.textContent=`${g.length} ${c.charUnit}`,ut.href=g,di(p,g),K(),M(c.toastGenerated(p.to))}),at.addEventListener("click",()=>{at.select()}),Ut(),K()}se&&_s();
