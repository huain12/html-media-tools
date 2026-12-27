
"use strict";
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function safeUrl(u){u=String(u||"").trim();if(!u)return "";if(/^\s*(javascript|data|vbscript):/i.test(u))return "";return u;}
function mimeFor(u,kind){var m=String(u).toLowerCase().match(/\.(mp3|ogg|oga|wav|m4a|aac|flac|mp4|webm|ogv|mov)(?:\?|#|$)/);if(!m)return "";
 var map={mp3:"audio/mpeg",ogg:kind==="video"?"video/ogg":"audio/ogg",oga:"audio/ogg",wav:"audio/wav",m4a:"audio/mp4",aac:"audio/aac",flac:"audio/flac",mp4:"video/mp4",webm:"video/webm",ogv:"video/ogg",mov:"video/quicktime"};return map[m[1]]||"";}
function boolAttrs(o,names){var out="";names.forEach(function(n){if(o[n])out+=" "+n;});return out;}
function genAudio(o){
 var srcs=(o.sources||[]).map(safeUrl).filter(Boolean);
 var lines=[];
 if(o.title||o.artist){lines.push("<figure>");if(o.title)lines.push("  <figcaption><strong>"+esc(o.title)+"</strong>"+(o.artist?" — "+esc(o.artist):"")+"</figcaption>");}
 var pad=lines.length?"  ":"";
 var attrs=boolAttrs(o,["controls","autoplay","loop","muted"]);
 if(o.preload&&o.preload!=="metadata")attrs+=" preload=\""+esc(o.preload)+"\"";
 else attrs+=" preload=\"metadata\"";
 if(o.responsive)attrs+=" style=\"width:100%;max-width:640px\"";
 lines.push(pad+"<audio"+attrs+">");
 srcs.forEach(function(s){var t=mimeFor(s,"audio");lines.push(pad+"  <source src=\""+esc(s)+"\""+(t?" type=\""+t+"\"":"")+">");});
 lines.push(pad+"  Your browser does not support the audio element.");
 lines.push(pad+"</audio>");
 if(o.title||o.artist)lines.push("</figure>");
 return lines.join("\n");
}
function genVideo(o){
 var srcs=(o.sources||[]).map(safeUrl).filter(Boolean);
 var attrs=boolAttrs(o,["controls","autoplay","loop","muted","playsinline"]);
 attrs+=" preload=\""+esc(o.preload||"metadata")+"\"";
 var poster=safeUrl(o.poster);if(poster)attrs+=" poster=\""+esc(poster)+"\"";
 var w=parseInt(o.width,10),h=parseInt(o.height,10);
 if(o.responsive){
   var ratio=(w>0&&h>0)?(h/w*100):56.25;
   var out=["<div style=\"position:relative;width:100%;max-width:"+(w>0?w:800)+"px;padding-top:"+ratio.toFixed(2)+"%;height:0;overflow:hidden\">",
   "  <video"+attrs+" style=\"position:absolute;top:0;left:0;width:100%;height:100%\">"];
   srcs.forEach(function(s){var t=mimeFor(s,"video");out.push("    <source src=\""+esc(s)+"\""+(t?" type=\""+t+"\"":"")+">");});
   out.push("    Your browser does not support the video tag.","  </video>","</div>");
   return out.join("\n");
 }
 if(w>0)attrs+=" width=\""+w+"\"";if(h>0)attrs+=" height=\""+h+"\"";
 var lines=["<video"+attrs+">"];
 srcs.forEach(function(s){var t=mimeFor(s,"video");lines.push("  <source src=\""+esc(s)+"\""+(t?" type=\""+t+"\"":"")+">");});
 lines.push("  Your browser does not support the video tag.","</video>");
 return lines.join("\n");
}
function youtubeId(input){
 var s=String(input||"").trim();if(!s)return "";
 if(/^[A-Za-z0-9_-]{11}$/.test(s))return s;
 var m=s.match(/(?:youtube\.com\/(?:watch\?[^#]*v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
 return m?m[1]:"";
}
function genYouTube(o){
 var id=youtubeId(o.url);if(!id)return "";
 var host=o.nocookie?"www.youtube-nocookie.com":"www.youtube.com";
 var params=[];
 var start=parseInt(o.start,10);if(start>0)params.push("start="+start);
 if(o.controls===false)params.push("controls=0");
 if(o.autoplay){params.push("autoplay=1");params.push("mute=1");}
 if(o.loop){params.push("loop=1");params.push("playlist="+id);}
 if(o.rel===false)params.push("rel=0");
 var src="https://"+host+"/embed/"+id+(params.length?"?"+params.join("&"):"");
 var title=esc(o.title||"YouTube video player");
 var allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
 var w=parseInt(o.width,10)||560,h=parseInt(o.height,10)||315;
 if(o.responsive){
   var ratio=(h/w*100).toFixed(2);
   return ["<div style=\"position:relative;width:100%;max-width:"+w+"px;padding-top:"+ratio+"%;height:0;overflow:hidden\">",
   "  <iframe src=\""+src+"\" title=\""+title+"\" style=\"position:absolute;top:0;left:0;width:100%;height:100%;border:0\"",
   "    allow=\""+allow+"\""+(o.fullscreen!==false?" allowfullscreen":"")+" loading=\"lazy\" referrerpolicy=\"strict-origin-when-cross-origin\"></iframe>",
   "</div>"].join("\n");
 }
 return "<iframe width=\""+w+"\" height=\""+h+"\" src=\""+src+"\" title=\""+title+"\" style=\"border:0\" allow=\""+allow+"\""+(o.fullscreen!==false?" allowfullscreen":"")+" loading=\"lazy\" referrerpolicy=\"strict-origin-when-cross-origin\"></iframe>";
}
if(typeof module!=="undefined"&&module.exports){module.exports={esc:esc,safeUrl:safeUrl,mimeFor:mimeFor,genAudio:genAudio,genVideo:genVideo,youtubeId:youtubeId,genYouTube:genYouTube};}
