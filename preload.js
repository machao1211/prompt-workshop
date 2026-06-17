const { contextBridge, clipboard, ipcRenderer } = require('electron');
const https = require('https');
const k='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR3Z3dycWxrdG96aGVxcmh1a3pwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE2NTIzMDUsImV4cCI6MjA5NzIyODMwNX0.HKykVBO6Lf4nZTCMDQ3Bv1WWntSRkr8aB3DOrp5nDzo';
contextBridge.exposeInMainWorld('electronAPI',{
  copyToClipboard:function(t){clipboard.writeText(t)},
  supabaseLogin:function(user,pwd){
    return new Promise(function(r){
      var req=https.get('https://dwgwrqlktozheqrhukzp.supabase.co/rest/v1/app_users?username=eq.'+encodeURIComponent(user)+'&passwd=eq.'+encodeURIComponent(pwd)+'&select=username',{headers:{apikey:k}},function(res){
        var d='';res.on('data',function(c){d+=c});res.on('end',function(){try{var j=JSON.parse(d);r({ok:Array.isArray(j)&&j.length>0,error:Array.isArray(j)?'':(j.message||'ERROR')})}catch(e){r({ok:false,error:':'+d})}})
      });
      req.setTimeout(8000,function(){req.destroy();r({ok:false,error:'请求超时'})});
      req.on('error',function(e){r({ok:false,error:'网络错误: '+e.message})})
    })
  }
});