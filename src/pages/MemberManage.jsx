import { useState, useRef, useEffect } from "react";

const ALL_STORES = [
  { id:"s1",  name:"俊丽汽车销售服务",   short:"俊丽",     region:"广州" },
  { id:"s2",  name:"长城xxx旗舰店",      short:"长城xxx",  region:"广州" },
  { id:"s3",  name:"厂物福惠直营店",     short:"厂物福惠", region:"深圳" },
  { id:"s4",  name:"唯普汽车广场",       short:"唯普",     region:"广州" },
  { id:"s5",  name:"东莞悦途汽车",       short:"悦途",     region:"东莞" },
  { id:"s6",  name:"佛山鑫达二手车",     short:"鑫达",     region:"佛山" },
  { id:"s7",  name:"珠海新源汽贸",       short:"新源",     region:"珠海" },
  { id:"s8",  name:"中山恒通车业",       short:"恒通",     region:"中山" },
  { id:"s9",  name:"惠州博远汽车",       short:"博远",     region:"惠州" },
  { id:"s10", name:"江门骏腾贸易",       short:"骏腾",     region:"江门" },
  { id:"s11", name:"广州天河永泰二手车", short:"永泰",     region:"广州" },
  { id:"s12", name:"深圳南山优车行",     short:"优车行",   region:"深圳" },
  { id:"s13", name:"东莞石碣众诚汽贸",  short:"众诚",     region:"东莞" },
  { id:"s14", name:"广州花都鑫铭汽车",  short:"鑫铭",     region:"广州" },
  { id:"s15", name:"佛山南海德众车行",  short:"德众",     region:"佛山" },
  { id:"s16", name:"深圳龙华恒盛汽车",  short:"恒盛",     region:"深圳" },
  { id:"s17", name:"珠海香洲盛达汽贸",  short:"盛达",     region:"珠海" },
  { id:"s18", name:"广州番禺利华车业",  short:"利华",     region:"广州" },
  { id:"s19", name:"中山小榄腾越汽车",  short:"腾越",     region:"中山" },
  { id:"s20", name:"惠州仲恺通达汽贸",  short:"通达",     region:"惠州" },
  { id:"s21", name:"东莞长安骏驰汽车",  short:"骏驰",     region:"东莞" },
  { id:"s22", name:"广州白云瑞祥车行",  short:"瑞祥",     region:"广州" },
  { id:"s23", name:"深圳福田鸿润汽车",  short:"鸿润",     region:"深圳" },
  { id:"s24", name:"肇庆高要德信汽贸",  short:"德信",     region:"肇庆" },
  { id:"s25", name:"清远连州华盛汽车",  short:"华盛",     region:"清远" },
  { id:"s26", name:"广州增城鑫骏车业",  short:"鑫骏",     region:"广州" },
  { id:"s27", name:"汕头龙湖嘉成汽贸",  short:"嘉成",     region:"汕头" },
  { id:"s28", name:"深圳宝安新世纪车行",short:"新世纪",   region:"深圳" },
  { id:"s29", name:"东莞虎门泰豪汽车",  short:"泰豪",     region:"东莞" },
  { id:"s30", name:"广州荔湾众腾车业",  short:"众腾",     region:"广州" },
  { id:"s31", name:"江门台山宏远汽贸",  short:"宏远",     region:"江门" },
  { id:"s32", name:"中山古镇盛辉汽车",  short:"盛辉",     region:"中山" },
  { id:"s33", name:"佛山顺德亿丰车行",  short:"亿丰",     region:"佛山" },
  { id:"s34", name:"惠州博罗裕丰汽贸",  short:"裕丰",     region:"惠州" },
  { id:"s35", name:"珠海斗门瑞通汽车",  short:"瑞通",     region:"珠海" },
];

const INIT_MEMBERS = [
  { id:"m1", username:"cv06",   name:"张*三", phone:"130****4608", boundIds:["s1","s2","s3","s4","s5","s6","s7","s8","s9","s10","s11","s12","s13","s14","s15","s16","s17","s18","s19","s20","s21","s22","s23","s24","s25","s26","s27","s28","s29","s30"], reg:"2021-02-28 10:30" },
  { id:"m2", username:"cp254",  name:"李*三", phone:"130****4607", boundIds:["s1","s2","s3","s4"], reg:"2021-02-28 10:30" },
  { id:"m3", username:"mj4236", name:"王*三", phone:"130****4609", boundIds:["s1","s2"], reg:"2021-02-28 10:30" },
];

const C = {
  primary:"#1677FF", primaryHov:"#0958D9", primaryLight:"#E6F4FF",
  border:"#E4E7ED", bg:"#F5F7FA", surface:"#FFFFFF",
  text:"#1D2129", textSub:"#4E5969", textMuted:"#86909C",
  tag:"#EEF3FF", tagBorder:"#BEC8FF",
  added:"#F0FDF4", addedBorder:"#86EFAC", addedText:"#15803D",
  removed:"#FEF2F2", removedBorder:"#FCA5A5", removedText:"#DC2626",
  shadow:"0 6px 24px rgba(0,0,0,0.08)",
  modalShadow:"0 12px 48px rgba(0,0,0,0.14)",
};

function StoreCountTooltip({ ids, label }) {
  const [show, setShow] = useState(false);
  const [pos, setPos]   = useState({ top:0, left:0 });
  const ref   = useRef(null);
  const timer = useRef(null);
  const stores = ALL_STORES.filter(s => ids.includes(s.id));
  const onEnter = () => {
    clearTimeout(timer.current);
    const r = ref.current?.getBoundingClientRect();
    if (r) setPos({ top: r.bottom + window.scrollY + 6, left: r.left + window.scrollX });
    setShow(true);
  };
  const onLeave = () => { timer.current = setTimeout(() => setShow(false), 150); };
  return (
    <>
      <span ref={ref} onMouseEnter={onEnter} onMouseLeave={onLeave}
        style={{ color:C.primary, cursor:"default", fontSize:13, fontWeight:500 }}>
        {label}
      </span>
      {show && (
        <div onMouseEnter={()=>clearTimeout(timer.current)} onMouseLeave={onLeave}
          style={{ position:"absolute", zIndex:9999, top:pos.top, left:pos.left,
            width:260, background:C.surface, border:`1px solid ${C.border}`,
            borderRadius:8, boxShadow:C.shadow, overflow:"hidden", pointerEvents:"auto" }}>
          <div style={{ padding:"8px 12px 6px", borderBottom:`1px solid ${C.border}`,
            fontSize:12, fontWeight:600, color:C.textSub, background:"#FAFBFF" }}>
            全部权限门店（{stores.length}）
          </div>
          <div style={{ maxHeight:220, overflowY:"auto", padding:"4px 0" }}>
            {stores.map((s,i)=>(
              <div key={s.id} style={{ display:"flex", alignItems:"center", gap:8,
                padding:"6px 12px", borderBottom: i<stores.length-1?`1px solid #F5F7FA`:"none",
                fontSize:13, color:C.text }}>
                <span style={{ flex:1 }}>{s.name}</span>
                <span style={{ fontSize:11, color:C.textMuted }}>{s.region}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

function EditModal({ member, onClose, onSave }) {
  const initBound = member.boundIds;
  const [bound, setBound]     = useState(initBound);
  const [added, setAdded]     = useState([]);
  const [removed, setRemoved] = useState([]);
  const [query, setQuery]     = useState("");
  const [dropOpen, setDrop]   = useState(false);
  const [saving, setSaving]   = useState(false);
  const [saved, setSaved]     = useState(false);
  const wrapRef  = useRef(null);
  const inputRef = useRef(null);

  useEffect(()=>{
    const h = e => { if(wrapRef.current&&!wrapRef.current.contains(e.target)) setDrop(false); };
    document.addEventListener("mousedown",h);
    return ()=>document.removeEventListener("mousedown",h);
  },[]);

  const changed      = added.length>0 || removed.length>0;
  const boundStores  = ALL_STORES.filter(s=>bound.includes(s.id));
  const dropResults  = query.trim() ? ALL_STORES.filter(s=>s.name.includes(query)||s.short.includes(query)) : [];

  const addStore = id => {
    if(bound.includes(id)) return;
    setBound(b=>[...b,id]); setAdded(a=>[...a,id]);
    setRemoved(r=>r.filter(x=>x!==id)); setQuery(""); setDrop(false);
    inputRef.current?.focus();
  };
  const removeStore = id => {
    setBound(b=>b.filter(x=>x!==id));
    if(added.includes(id)) setAdded(a=>a.filter(x=>x!==id));
    else setRemoved(r=>[...r,id]);
  };
  const undoAdd    = id => { setBound(b=>b.filter(x=>x!==id)); setAdded(a=>a.filter(x=>x!==id)); };
  const undoRemove = id => { setBound(b=>[...b,id]); setRemoved(r=>r.filter(x=>x!==id)); };
  const handleSave = async () => {
    setSaving(true);
    await new Promise(r=>setTimeout(r,800));
    setSaving(false); setSaved(true);
    setTimeout(()=>{ onSave(member.id, bound); onClose(); }, 800);
  };

  const regionGroups = boundStores.reduce((acc,s)=>{ (acc[s.region]||(acc[s.region]=[])).push(s); return acc; },{});

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)",
      display:"flex", alignItems:"center", justifyContent:"center",
      zIndex:1000, backdropFilter:"blur(2px)", animation:"fadeIn .15s ease" }}>
      <div style={{ width:640, height:620, background:C.surface, borderRadius:12,
        boxShadow:C.modalShadow, display:"flex", flexDirection:"column",
        animation:"slideUp .22s cubic-bezier(.34,1.1,.64,1)",
        fontFamily:"'PingFang SC','Microsoft YaHei',sans-serif", overflow:"hidden" }}>

        {/* Header */}
        <div style={{ padding:"18px 24px 14px", borderBottom:`1px solid ${C.border}`, flexShrink:0 }}>
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between" }}>
            <div>
              <div style={{ fontSize:16, fontWeight:700, color:C.text }}>修改查阅范围</div>
              <div style={{ marginTop:5, display:"flex", gap:16, fontSize:13, color:C.textSub }}>
                <span>用户名：<b style={{color:C.text}}>{member.username}</b></span>
                <span>姓名：<b style={{color:C.text}}>{member.name}</b></span>
                <span>手机：<b style={{color:C.text}}>{member.phone}</b></span>
              </div>
            </div>
            <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer",
              fontSize:20, color:C.textMuted, padding:"0 2px", lineHeight:1 }}>×</button>
          </div>
        </div>

        {/* Body */}
        <div style={{ flex:1, minHeight:0, display:"flex", flexDirection:"column",
          padding:"14px 24px 0", gap:10, overflow:"hidden" }}>

          {/* Search */}
          <div ref={wrapRef} style={{ position:"relative", flexShrink:0 }}>
            <div style={{ fontSize:12, fontWeight:600, color:C.textSub, marginBottom:6 }}>新增关联门店</div>
            <div style={{ position:"relative" }}>
              <span style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)",
                fontSize:14, color:C.textMuted, pointerEvents:"none" }}>🔍</span>
              <input ref={inputRef} value={query}
                onChange={e=>{ setQuery(e.target.value); setDrop(e.target.value.trim().length>0); }}
                onFocus={()=>{ if(query.trim()) setDrop(true); }}
                placeholder="搜索门店名称，选择后新增关联…"
                style={{ width:"100%", boxSizing:"border-box", padding:"8px 28px 8px 30px",
                  border:`1.5px solid ${dropOpen?C.primary:C.border}`,
                  borderRadius: dropOpen?"6px 6px 0 0":6,
                  fontSize:13, color:C.text, background:"#FAFBFF", outline:"none",
                  fontFamily:"inherit", transition:"border-color .14s" }}/>
              {query && (
                <button onClick={()=>{ setQuery(""); setDrop(false); inputRef.current?.focus(); }}
                  style={{ position:"absolute", right:8, top:"50%", transform:"translateY(-50%)",
                    background:"none", border:"none", cursor:"pointer", color:C.textMuted, fontSize:15, padding:2 }}>×</button>
              )}
            </div>
            {dropOpen && (
              <div style={{ position:"absolute", top:"100%", left:0, right:0, zIndex:400,
                background:C.surface, border:`1.5px solid ${C.primary}`, borderTop:"none",
                borderRadius:"0 0 6px 6px", maxHeight:180, overflowY:"auto",
                boxShadow:"0 8px 20px rgba(0,0,0,0.1)" }}>
                {dropResults.length===0
                  ? <div style={{ padding:"14px", textAlign:"center", fontSize:13, color:C.textMuted }}>未找到匹配门店</div>
                  : dropResults.map((s,i)=>{
                    const already = bound.includes(s.id);
                    return (
                      <div key={s.id} style={{ display:"flex", alignItems:"center", gap:8,
                        padding:"8px 12px", borderBottom: i<dropResults.length-1?`1px solid #F5F7FA`:"none",
                        transition:"background .1s" }}
                        onMouseEnter={e=>{ if(!already) e.currentTarget.style.background="#F5F7FF"; }}
                        onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                        <span style={{ flex:1, fontSize:13, color:C.text }}>{s.name}</span>
                        <span style={{ fontSize:11, color:C.textMuted }}>{s.region}</span>
                        {already
                          ? <span style={{ fontSize:11, background:C.primaryLight, color:C.primary,
                              border:`1px solid ${C.tagBorder}`, borderRadius:4, padding:"1px 6px" }}>已关联</span>
                          : <button onClick={()=>addStore(s.id)} style={{ padding:"3px 10px", borderRadius:4,
                              fontSize:12, fontWeight:600, border:`1.5px solid ${C.primary}`,
                              background:"transparent", color:C.primary, cursor:"pointer",
                              fontFamily:"inherit", transition:"all .12s" }}
                              onMouseEnter={e=>{ e.currentTarget.style.background=C.primary; e.currentTarget.style.color="#fff"; }}
                              onMouseLeave={e=>{ e.currentTarget.style.background="transparent"; e.currentTarget.style.color=C.primary; }}>
                              + 新增
                            </button>
                        }
                      </div>
                    );
                  })
                }
              </div>
            )}
          </div>

          {/* Changes */}
          {changed && (
            <div style={{ flexShrink:0, borderRadius:7, overflow:"hidden",
              border:`1px solid ${C.border}`, animation:"fadeIn .18s ease" }}>
              {added.length>0 && (
                <div style={{ padding:"8px 12px", background:"#F0FDF4",
                  borderBottom: removed.length>0?`1px solid ${C.border}`:"none" }}>
                  <div style={{ fontSize:11, fontWeight:600, color:"#15803D", marginBottom:5 }}>＋ 本次新增（{added.length}）</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
                    {added.map(id=>{ const s=ALL_STORES.find(x=>x.id===id); return s?(
                      <span key={id} style={{ display:"inline-flex", alignItems:"center", gap:3,
                        padding:"2px 8px 2px 10px", borderRadius:20, fontSize:12,
                        background:"#DCFCE7", border:"1px solid #86EFAC", color:"#15803D",
                        animation:"chipIn .2s cubic-bezier(.34,1.4,.64,1)" }}>
                        {s.name}
                        <button onClick={()=>undoAdd(id)} style={{ background:"none", border:"none",
                          cursor:"pointer", color:"#15803D", opacity:.6, padding:"0 0 0 2px", fontSize:13, lineHeight:1 }}>×</button>
                      </span>
                    ):null; })}
                  </div>
                </div>
              )}
              {removed.length>0 && (
                <div style={{ padding:"8px 12px", background:"#FFF5F5" }}>
                  <div style={{ fontSize:11, fontWeight:600, color:"#DC2626", marginBottom:5 }}>－ 本次删减（{removed.length}）</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
                    {removed.map(id=>{ const s=ALL_STORES.find(x=>x.id===id); return s?(
                      <span key={id} style={{ display:"inline-flex", alignItems:"center", gap:3,
                        padding:"2px 8px 2px 10px", borderRadius:20, fontSize:12,
                        background:"#FEE2E2", border:"1px solid #FCA5A5", color:"#DC2626",
                        animation:"chipIn .2s cubic-bezier(.34,1.4,.64,1)" }}>
                        {s.name}
                        <button onClick={()=>undoRemove(id)} style={{ background:"none", border:"none",
                          cursor:"pointer", color:"#DC2626", opacity:.6, padding:"0 0 0 2px", fontSize:13, lineHeight:1 }}>×</button>
                      </span>
                    ):null; })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Bound stores */}
          <div style={{ flex:1, minHeight:0, display:"flex", flexDirection:"column" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:6, flexShrink:0 }}>
              <div style={{ fontSize:12, fontWeight:600, color:C.textSub }}>
                已关联门店
                <span style={{ display:"inline-flex", alignItems:"center", justifyContent:"center",
                  minWidth:20, height:20, borderRadius:10, padding:"0 5px",
                  background:C.primaryLight, color:C.primary, fontSize:11, fontWeight:700, marginLeft:6 }}>
                  {bound.length}
                </span>
              </div>
              {bound.length>0 && (
                <button onClick={()=>{ setRemoved(r=>[...r,...bound.filter(id=>!added.includes(id)&&!r.includes(id))]); setBound([]); setAdded([]); }}
                  style={{ fontSize:12, color:"#DC2626", background:"none", border:"none", cursor:"pointer", padding:0 }}>
                  清除全部
                </button>
              )}
            </div>
            <div style={{ flex:1, minHeight:0, overflowY:"auto", border:`1px solid ${C.border}`, borderRadius:7, background:"#FAFBFF" }}>
              {bound.length===0
                ? <div style={{ padding:"32px 0", textAlign:"center", color:C.textMuted, fontSize:13 }}>暂无关联门店，该用户将无法查看任何车辆</div>
                : Object.entries(regionGroups).map(([region, stores])=>(
                  <div key={region}>
                    <div style={{ padding:"5px 14px 4px", background:"#F0F4FF",
                      borderBottom:`1px solid ${C.border}`, borderTop:`1px solid ${C.border}`,
                      fontSize:11, fontWeight:600, color:C.primary,
                      display:"flex", alignItems:"center", gap:6, position:"sticky", top:0, zIndex:1 }}>
                      <span>{region}</span>
                      <span style={{ fontWeight:400, color:C.textMuted }}>{stores.length} 家</span>
                    </div>
                    {stores.map((s,i)=>{
                      const isNew = added.includes(s.id);
                      return (
                        <div key={s.id} style={{ display:"flex", alignItems:"center", gap:8,
                          padding:"8px 14px", borderBottom: i<stores.length-1?`1px solid #F5F7FA`:"none",
                          background: isNew?"#F0FDF4":"transparent", transition:"background .12s" }}
                          onMouseEnter={e=>{ if(!isNew) e.currentTarget.style.background="#F8F9FF"; }}
                          onMouseLeave={e=>{ e.currentTarget.style.background=isNew?"#F0FDF4":"transparent"; }}>
                          <span style={{ flex:1, fontSize:13, color:C.text }}>{s.name}</span>
                          {isNew && <span style={{ fontSize:11, background:"#DCFCE7", color:"#15803D",
                            border:"1px solid #86EFAC", borderRadius:4, padding:"1px 5px" }}>新增</span>}
                          <button onClick={()=>removeStore(s.id)} style={{ fontSize:12, color:C.textMuted,
                            background:"none", border:"none", cursor:"pointer", padding:"2px 6px",
                            borderRadius:4, transition:"all .12s", fontFamily:"inherit" }}
                            onMouseEnter={e=>{ e.currentTarget.style.color="#DC2626"; e.currentTarget.style.background="#FEE2E2"; }}
                            onMouseLeave={e=>{ e.currentTarget.style.color=C.textMuted; e.currentTarget.style.background="none"; }}>
                            移除
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ))
              }
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding:"12px 24px 16px", borderTop:`1px solid ${C.border}`,
          display:"flex", alignItems:"center", justifyContent:"space-between",
          background:"#FAFBFF", flexShrink:0 }}>
          <span style={{ fontSize:13, color:changed?C.primary:C.textMuted, fontWeight:changed?500:400 }}>
            {changed ? `● 新增 ${added.length} 家 · 删减 ${removed.length} 家` : "暂无变更"}
          </span>
          <div style={{ display:"flex", gap:10 }}>
            <button onClick={onClose} style={{ padding:"7px 18px", borderRadius:6, fontSize:13,
              border:`1px solid ${C.border}`, background:C.surface, color:C.textSub,
              cursor:"pointer", fontFamily:"inherit", transition:"all .14s" }}
              onMouseEnter={e=>{ e.currentTarget.style.borderColor=C.primary; e.currentTarget.style.color=C.primary; }}
              onMouseLeave={e=>{ e.currentTarget.style.borderColor=C.border; e.currentTarget.style.color=C.textSub; }}>
              取消
            </button>
            <button onClick={handleSave} disabled={!changed||saving||saved}
              style={{ padding:"7px 22px", borderRadius:6, fontSize:13, fontWeight:600, border:"none",
                cursor:(!changed||saving||saved)?"not-allowed":"pointer",
                background:saved?"#16A34A":!changed?"#C5CEFF":C.primary,
                color:"#fff", fontFamily:"inherit", transition:"all .18s",
                display:"flex", alignItems:"center", gap:7, minWidth:76, justifyContent:"center" }}
              onMouseEnter={e=>{ if(changed&&!saving&&!saved) e.currentTarget.style.background=C.primaryHov; }}
              onMouseLeave={e=>{ if(changed&&!saving&&!saved) e.currentTarget.style.background=C.primary; }}>
              {saving && <span style={{ width:12, height:12, border:"2px solid rgba(255,255,255,.3)",
                borderTopColor:"#fff", borderRadius:"50%", display:"inline-block",
                animation:"spin .7s linear infinite" }}/>}
              {saved?"✓ 已保存":saving?"保存中…":"保存"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MemberManage() {
  const [members, setMembers]   = useState(INIT_MEMBERS);
  const [editTarget, setEdit]   = useState(null);
  const [searchUser, setSearch] = useState("");

  const filtered = members.filter(m =>
    !searchUser || m.username.includes(searchUser) || m.name.includes(searchUser) || m.phone.includes(searchUser)
  );

  const handleSave = (memberId, newBoundIds) => {
    setMembers(ms => ms.map(m => m.id===memberId ? {...m, boundIds:newBoundIds} : m));
  };

  return (
    <div style={{ minHeight:"100vh", background:C.bg,
      fontFamily:"'PingFang SC','Microsoft YaHei',sans-serif", fontSize:14 }}>
      <style>{`
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes slideUp{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}
        @keyframes chipIn{from{opacity:0;transform:scale(.75)}to{opacity:1;transform:scale(1)}}
        @keyframes spin{to{transform:rotate(360deg)}}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-thumb{background:#C5CEFF;border-radius:99px}
        ::-webkit-scrollbar-track{background:transparent}
      `}</style>
      <div style={{ padding:"20px 28px" }}>
        <div style={{ fontSize:13, color:C.textMuted, marginBottom:14 }}>
          <span>首页</span><span style={{ margin:"0 6px" }}>/</span>
          <span>共享拍</span><span style={{ margin:"0 6px" }}>/</span>
          <span style={{ color:C.text }}>共享拍会员管理</span>
        </div>
        <div style={{ fontSize:18, fontWeight:700, color:C.text, marginBottom:18 }}>共享拍会员管理</div>

        {/* Search */}
        <div style={{ background:C.surface, borderRadius:8, padding:"14px 18px",
          display:"flex", alignItems:"center", gap:16, flexWrap:"wrap",
          boxShadow:"0 1px 6px rgba(0,0,0,0.05)", marginBottom:16, border:`1px solid ${C.border}` }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ color:C.textSub, whiteSpace:"nowrap" }}>用户</span>
            <input value={searchUser} onChange={e=>setSearch(e.target.value)}
              placeholder="手机/用户名/姓名"
              style={{ padding:"6px 10px", borderRadius:6, border:`1px solid ${C.border}`,
                fontSize:13, color:C.text, outline:"none", width:180, fontFamily:"inherit" }}
              onFocus={e=>e.target.style.borderColor=C.primary}
              onBlur={e=>e.target.style.borderColor=C.border}/>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
            <button onClick={()=>setSearch("")} style={{ padding:"6px 16px", borderRadius:6, fontSize:13,
              border:`1px solid ${C.border}`, background:C.surface, color:C.textSub,
              cursor:"pointer", fontFamily:"inherit", display:"flex", alignItems:"center", gap:4 }}>↺ 重置</button>
            <button style={{ padding:"6px 18px", borderRadius:6, fontSize:13, fontWeight:600,
              border:"none", background:C.primary, color:"#fff", cursor:"pointer", fontFamily:"inherit" }}>🔍 查询</button>
            <button style={{ padding:"6px 16px", borderRadius:6, fontSize:13,
              border:`1px solid ${C.border}`, background:C.surface, color:C.textSub,
              cursor:"pointer", fontFamily:"inherit" }}>↓ 导出</button>
          </div>
        </div>

        {/* Table */}
        <div style={{ background:C.surface, borderRadius:8, overflow:"visible",
          boxShadow:"0 1px 6px rgba(0,0,0,0.05)", border:`1px solid ${C.border}` }}>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead>
              <tr style={{ background:"#F5F7FA" }}>
                {[{label:"用户名",w:"12%"},{label:"姓名",w:"8%"},{label:"手机",w:"14%"},
                  {label:"共享拍权限门店",w:"40%"},{label:"注册时间",w:"16%"},{label:"操作",w:"10%"}
                ].map(col=>(
                  <th key={col.label} style={{ padding:"11px 16px", textAlign:"left", fontSize:13,
                    fontWeight:600, color:C.textSub, borderBottom:`2px solid ${C.border}`,
                    width:col.w, whiteSpace:"nowrap" }}>{col.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(m=>{
                const stores  = ALL_STORES.filter(s=>m.boundIds.includes(s.id));
                const visible  = stores.slice(0,3);
                const overflow = stores.slice(3);
                return (
                  <tr key={m.id} style={{ transition:"background .1s" }}
                    onMouseEnter={e=>Array.from(e.currentTarget.cells).forEach(c=>c.style.background="#F8F9FF")}
                    onMouseLeave={e=>Array.from(e.currentTarget.cells).forEach(c=>c.style.background="")}>
                    <td style={{ padding:"12px 16px", borderBottom:`1px solid ${C.border}` }}>
                      <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                        <span style={{ fontSize:13, color:"#1677FF" }}>🛡</span>
                        <span style={{ fontSize:13, fontWeight:500, color:C.text }}>{m.username}</span>
                      </div>
                    </td>
                    <td style={{ padding:"12px 16px", borderBottom:`1px solid ${C.border}`, fontSize:13, color:C.text }}>{m.name}</td>
                    <td style={{ padding:"12px 16px", borderBottom:`1px solid ${C.border}`, fontSize:13, color:C.textSub }}>{m.phone}</td>
                    <td style={{ padding:"12px 16px", borderBottom:`1px solid ${C.border}`, position:"relative" }}>
                      <div style={{ display:"flex", alignItems:"center", flexWrap:"wrap", gap:4 }}>
                        {visible.map(s=>(
                          <span key={s.id} style={{ fontSize:12, padding:"2px 8px", borderRadius:10,
                            background:C.tag, border:`1px solid ${C.tagBorder}`, color:C.primary, whiteSpace:"nowrap" }}>
                            {s.short}
                          </span>
                        ))}
                        {overflow.length>0 && <StoreCountTooltip ids={m.boundIds} label={`共计${m.boundIds.length}家`}/>}
                        {m.boundIds.length===0 && <span style={{ fontSize:12, color:C.textMuted }}>暂无关联门店</span>}
                      </div>
                    </td>
                    <td style={{ padding:"12px 16px", borderBottom:`1px solid ${C.border}`, fontSize:13, color:C.textMuted, whiteSpace:"nowrap" }}>{m.reg}</td>
                    <td style={{ padding:"12px 16px", borderBottom:`1px solid ${C.border}` }}>
                      <button onClick={()=>setEdit(m)} style={{ fontSize:13, color:C.primary, background:"none",
                        border:"none", cursor:"pointer", padding:0, fontFamily:"inherit", whiteSpace:"nowrap" }}>
                        修改查阅范围
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div style={{ padding:"12px 18px", display:"flex", alignItems:"center",
            justifyContent:"space-between", borderTop:`1px solid ${C.border}`, background:"#FAFBFF" }}>
            <span style={{ fontSize:13, color:C.textMuted }}>共 {filtered.length} 条</span>
            <div style={{ display:"flex", gap:4 }}>
              {[1,2,3].map(n=>(
                <button key={n} style={{ width:30, height:30, borderRadius:5, fontSize:13,
                  border:`1px solid ${n===1?C.primary:C.border}`,
                  background:n===1?C.primary:C.surface, color:n===1?"#fff":C.textSub, cursor:"pointer" }}>{n}</button>
              ))}
            </div>
          </div>
        </div>
        <div style={{ marginTop:12, fontSize:12, color:C.textMuted }}>
          💡 hover「共计N家」可查看该用户全部权限门店；点击「修改查阅范围」进行编辑
        </div>
      </div>
      {editTarget && <EditModal member={editTarget} onClose={()=>setEdit(null)} onSave={handleSave}/>}
    </div>
  );
}
