import { useState } from "react";

const STORES = [
  { id:"st1", name:"俊丽汽车销售服务（广州）", short:"俊丽",    status:"normal", buyerCount:120, customerCount:45 },
  { id:"st2", name:"测试门店（已停用）",        short:"测试门店", status:"closed", buyerCount:38,  customerCount:0  },
  { id:"st3", name:"长城xxx旗舰店",            short:"长城xxx", status:"normal", buyerCount:86,  customerCount:30 },
  { id:"st4", name:"厂物福惠直营店",            short:"厂物福惠",status:"normal", buyerCount:54,  customerCount:12 },
  { id:"st5", name:"东莞悦途汽车",             short:"悦途",    status:"normal", buyerCount:23,  customerCount:8  },
  { id:"st6", name:"佛山鑫达二手车",           short:"鑫达",    status:"normal", buyerCount:67,  customerCount:21 },
];

const STORE_CUSTOMERS = {
  st1:[
    {id:"c1", phone:"138****8801",name:"张伟",  addedAt:"2025-11-02 14:30",addedBy:"门店自助"},
    {id:"c2", phone:"139****2233",name:"刘洋",  addedAt:"2025-11-08 09:15",addedBy:"门店自助"},
    {id:"c3", phone:"136****5566",name:"陈静",  addedAt:"2025-11-15 16:40",addedBy:"平台管理员"},
    {id:"c4", phone:"187****7788",name:"赵磊",  addedAt:"2025-11-20 11:22",addedBy:"门店自助"},
    {id:"c5", phone:"152****3344",name:"孙丽",  addedAt:"2025-11-25 13:05",addedBy:"门店自助"},
    {id:"c6", phone:"133****9900",name:"周建国",addedAt:"2025-12-01 10:00",addedBy:"平台管理员"},
    {id:"c7", phone:"177****6677",name:"吴梅",  addedAt:"2025-12-05 15:30",addedBy:"门店自助"},
    {id:"c8", phone:"158****4455",name:"郑浩",  addedAt:"2025-12-08 09:45",addedBy:"门店自助"},
  ],
  st3:[
    {id:"c9",  phone:"135****1122",name:"王建",addedAt:"2025-10-12 10:00",addedBy:"门店自助"},
    {id:"c10", phone:"189****3344",name:"李敏",addedAt:"2025-10-18 14:20",addedBy:"门店自助"},
    {id:"c11", phone:"176****5566",name:"赵华",addedAt:"2025-11-01 09:30",addedBy:"平台管理员"},
  ],
  st4:[
    {id:"c12",phone:"131****7788",name:"钱强",addedAt:"2025-11-10 11:00",addedBy:"门店自助"},
    {id:"c13",phone:"150****9900",name:"孙燕",addedAt:"2025-11-22 16:15",addedBy:"门店自助"},
  ],
  st5:[{id:"c14",phone:"188****2211",name:"周磊",addedAt:"2025-12-03 08:50",addedBy:"门店自助"}],
  st6:[
    {id:"c15",phone:"137****4433",name:"吴刚",addedAt:"2025-10-20 13:40",addedBy:"平台管理员"},
    {id:"c16",phone:"155****6655",name:"郑丽",addedAt:"2025-11-05 10:10",addedBy:"门店自助"},
    {id:"c17",phone:"166****8877",name:"王芳",addedAt:"2025-11-28 15:00",addedBy:"门店自助"},
  ],
  st2:[],
};

const C = {
  primary:"#1677FF", primaryHov:"#0958D9", primaryLight:"#E6F4FF",
  border:"#E4E7ED", bg:"#F5F7FA", surface:"#FFFFFF",
  text:"#1D2129", textSub:"#4E5969", textMuted:"#86909C",
  tag:"#EEF3FF", tagBorder:"#BEC8FF",
  green:"#15803D", greenBg:"#F0FDF4", greenBdr:"#86EFAC",
  red:"#DC2626", redBg:"#FEF2F2", redBdr:"#FCA5A5",
  orange:"#D97706", orangeBg:"#FFFBEB",
  shadow:"0 2px 12px rgba(0,0,0,0.07)",
  drawerShadow:"-8px 0 32px rgba(0,0,0,0.12)",
};

function AddModal({ storeName, onConfirm, onCancel }) {
  const [phone, setPhone]   = useState("");
  const [remark, setRemark] = useState("");
  const [err, setErr]       = useState("");
  const validate = () => {
    if (!/^1\d{10}$/.test(phone)) { setErr("请输入正确的11位手机号"); return false; }
    setErr(""); return true;
  };
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)",
      display:"flex", alignItems:"center", justifyContent:"center",
      zIndex:2000, backdropFilter:"blur(2px)", animation:"fadeIn .15s ease" }}>
      <div style={{ width:400, background:C.surface, borderRadius:10,
        boxShadow:"0 12px 40px rgba(0,0,0,0.15)",
        animation:"slideUp .2s cubic-bezier(.34,1.1,.64,1)",
        fontFamily:"'PingFang SC','Microsoft YaHei',sans-serif", overflow:"hidden" }}>
        <div style={{ height:3, background:C.primary }}/>
        <div style={{ padding:"20px 24px 16px" }}>
          <div style={{ fontSize:15, fontWeight:700, color:C.text, marginBottom:4 }}>添加客户</div>
          <div style={{ fontSize:13, color:C.textMuted, marginBottom:18 }}>门店：{storeName}</div>
          <div style={{ marginBottom:14 }}>
            <div style={{ fontSize:13, color:C.textSub, marginBottom:6 }}>手机号 <span style={{color:C.red}}>*</span></div>
            <input value={phone} onChange={e=>{ setPhone(e.target.value); setErr(""); }}
              placeholder="请输入客户手机号"
              style={{ width:"100%", boxSizing:"border-box", padding:"8px 12px", borderRadius:6,
                border:`1.5px solid ${err?C.red:C.border}`, fontSize:13, color:C.text,
                outline:"none", fontFamily:"inherit", transition:"border-color .14s" }}
              onFocus={e=>e.target.style.borderColor=err?C.red:C.primary}
              onBlur={e=>e.target.style.borderColor=err?C.red:C.border}/>
            {err && <div style={{ fontSize:12, color:C.red, marginTop:4 }}>{err}</div>}
          </div>
          <div style={{ marginBottom:4 }}>
            <div style={{ fontSize:13, color:C.textSub, marginBottom:6 }}>备注姓名（选填）</div>
            <input value={remark} onChange={e=>setRemark(e.target.value)}
              placeholder="请输入客户姓名"
              style={{ width:"100%", boxSizing:"border-box", padding:"8px 12px", borderRadius:6,
                border:`1.5px solid ${C.border}`, fontSize:13, color:C.text, outline:"none", fontFamily:"inherit" }}
              onFocus={e=>e.target.style.borderColor=C.primary}
              onBlur={e=>e.target.style.borderColor=C.border}/>
          </div>
          <div style={{ marginTop:14, padding:"10px 12px", borderRadius:6,
            background:C.orangeBg, border:`1px solid #FDE68A`, fontSize:12, color:"#92400E" }}>
            💡 添加后客户使用该手机号登录共享拍小程序，即可查看本门店车源
          </div>
        </div>
        <div style={{ padding:"12px 24px 18px", display:"flex", justifyContent:"flex-end", gap:10 }}>
          <button onClick={onCancel} style={{ padding:"7px 18px", borderRadius:6, fontSize:13,
            border:`1px solid ${C.border}`, background:C.surface, color:C.textSub,
            cursor:"pointer", fontFamily:"inherit", transition:"all .14s" }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor=C.primary; e.currentTarget.style.color=C.primary; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor=C.border; e.currentTarget.style.color=C.textSub; }}>取消</button>
          <button onClick={()=>{ if(validate()) onConfirm({phone,remark}); }}
            style={{ padding:"7px 22px", borderRadius:6, fontSize:13, fontWeight:600,
              border:"none", background:C.primary, color:"#fff", cursor:"pointer",
              fontFamily:"inherit", transition:"opacity .14s" }}
            onMouseEnter={e=>e.currentTarget.style.opacity=".85"}
            onMouseLeave={e=>e.currentTarget.style.opacity="1"}>确认添加</button>
        </div>
      </div>
    </div>
  );
}

function RemoveConfirm({ customer, onConfirm, onCancel }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)",
      display:"flex", alignItems:"center", justifyContent:"center",
      zIndex:2000, backdropFilter:"blur(2px)", animation:"fadeIn .15s ease" }}>
      <div style={{ width:380, background:C.surface, borderRadius:10,
        boxShadow:"0 12px 40px rgba(0,0,0,0.15)",
        animation:"slideUp .2s cubic-bezier(.34,1.1,.64,1)",
        fontFamily:"'PingFang SC','Microsoft YaHei',sans-serif", overflow:"hidden" }}>
        <div style={{ height:3, background:C.red }}/>
        <div style={{ padding:"20px 24px 16px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
            <div style={{ width:34, height:34, borderRadius:"50%", background:C.redBg,
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>⚠</div>
            <div style={{ fontSize:15, fontWeight:700, color:C.text }}>确认移除客户</div>
          </div>
          <div style={{ padding:"10px 12px", borderRadius:6, background:C.redBg,
            border:`1px solid ${C.redBdr}`, fontSize:13, color:C.textSub, lineHeight:1.7 }}>
            移除后，<b style={{color:C.text}}>{customer.name||customer.phone}</b> 将无法查看本门店车源。已参与的竞拍订单不受影响。
          </div>
        </div>
        <div style={{ padding:"12px 24px 18px", display:"flex", justifyContent:"flex-end", gap:10 }}>
          <button onClick={onCancel} style={{ padding:"7px 18px", borderRadius:6, fontSize:13,
            border:`1px solid ${C.border}`, background:C.surface, color:C.textSub,
            cursor:"pointer", fontFamily:"inherit", transition:"all .14s" }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor=C.primary; e.currentTarget.style.color=C.primary; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor=C.border; e.currentTarget.style.color=C.textSub; }}>取消</button>
          <button onClick={onConfirm} style={{ padding:"7px 22px", borderRadius:6, fontSize:13, fontWeight:600,
            border:"none", background:C.red, color:"#fff", cursor:"pointer", fontFamily:"inherit", transition:"opacity .14s" }}
            onMouseEnter={e=>e.currentTarget.style.opacity=".85"}
            onMouseLeave={e=>e.currentTarget.style.opacity="1"}>确认移除</button>
        </div>
      </div>
    </div>
  );
}

function CustomerDrawer({ store, customers, onClose, onAdd, onRemove }) {
  const [search, setSearch]           = useState("");
  const [showAdd, setShowAdd]         = useState(false);
  const [removeTarget, setRemoveTarget] = useState(null);
  const filtered = customers.filter(c => !search || c.phone.includes(search) || c.name.includes(search));

  return (
    <>
      <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.3)",
        zIndex:1000, animation:"fadeIn .2s ease" }}/>
      <div style={{ position:"fixed", top:0, right:0, bottom:0, width:560,
        background:C.surface, zIndex:1001, boxShadow:C.drawerShadow,
        display:"flex", flexDirection:"column",
        animation:"slideIn .25s cubic-bezier(.34,1.05,.64,1)",
        fontFamily:"'PingFang SC','Microsoft YaHei',sans-serif" }}>

        {/* Header */}
        <div style={{ padding:"18px 24px 14px", borderBottom:`1px solid ${C.border}`, flexShrink:0 }}>
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between" }}>
            <div>
              <div style={{ fontSize:16, fontWeight:700, color:C.text }}>客户列表</div>
              <div style={{ marginTop:4, display:"flex", gap:12, fontSize:13, color:C.textSub }}>
                <span>门店：<b style={{color:C.text}}>{store.short}</b></span>
                <span style={{color:C.border}}>|</span>
                <span>{store.name}</span>
              </div>
            </div>
            <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer",
              fontSize:20, color:C.textMuted, padding:"0 2px", lineHeight:1 }}>×</button>
          </div>
          <div style={{ marginTop:12, display:"flex", gap:16 }}>
            {[
              {label:"共享拍客户数", val:customers.length, color:C.primary, bg:C.primaryLight, bdr:C.tagBorder},
              {label:"平台管理员添加", val:customers.filter(c=>c.addedBy==="平台管理员").length, color:C.green, bg:C.greenBg, bdr:C.greenBdr},
              {label:"门店自助添加", val:customers.filter(c=>c.addedBy==="门店自助").length, color:C.textSub, bg:"#FAFBFF", bdr:C.border},
            ].map(item=>(
              <div key={item.label} style={{ padding:"8px 16px", borderRadius:7,
                background:item.bg, border:`1px solid ${item.bdr}` }}>
                <div style={{ fontSize:11, color:C.textMuted }}>{item.label}</div>
                <div style={{ fontSize:22, fontWeight:700, color:item.color, lineHeight:1.3 }}>{item.val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Toolbar */}
        <div style={{ padding:"12px 24px", borderBottom:`1px solid ${C.border}`,
          display:"flex", gap:10, flexShrink:0 }}>
          <div style={{ position:"relative", flex:1 }}>
            <span style={{ position:"absolute", left:9, top:"50%", transform:"translateY(-50%)",
              fontSize:13, color:C.textMuted, pointerEvents:"none" }}>🔍</span>
            <input value={search} onChange={e=>setSearch(e.target.value)}
              placeholder="搜索手机号或姓名…"
              style={{ width:"100%", boxSizing:"border-box", padding:"7px 10px 7px 28px",
                borderRadius:6, border:`1px solid ${C.border}`, fontSize:13,
                color:C.text, outline:"none", fontFamily:"inherit" }}
              onFocus={e=>e.target.style.borderColor=C.primary}
              onBlur={e=>e.target.style.borderColor=C.border}/>
          </div>
          <button onClick={()=>setShowAdd(true)} style={{ padding:"7px 16px", borderRadius:6,
            fontSize:13, fontWeight:600, border:"none", background:C.primary, color:"#fff",
            cursor:"pointer", fontFamily:"inherit", whiteSpace:"nowrap",
            display:"flex", alignItems:"center", gap:4 }}>＋ 添加客户</button>
        </div>

        {/* List */}
        <div style={{ flex:1, minHeight:0, overflowY:"auto" }}>
          {filtered.length===0
            ? <div style={{ padding:"60px 0", textAlign:"center", color:C.textMuted, fontSize:14 }}>
                {customers.length===0?"该门店暂无共享拍客户":"无匹配客户"}
              </div>
            : <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr style={{ background:"#F5F7FA", position:"sticky", top:0, zIndex:1 }}>
                    {["手机号","备注姓名","添加时间","添加方式","操作"].map(h=>(
                      <th key={h} style={{ padding:"10px 16px", textAlign:"left", fontSize:12,
                        fontWeight:600, color:C.textSub, borderBottom:`2px solid ${C.border}`, whiteSpace:"nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(c=>(
                    <tr key={c.id}
                      onMouseEnter={e=>Array.from(e.currentTarget.cells).forEach(td=>td.style.background="#F8F9FF")}
                      onMouseLeave={e=>Array.from(e.currentTarget.cells).forEach(td=>td.style.background="")}>
                      <td style={{ padding:"11px 16px", borderBottom:`1px solid ${C.border}`, fontSize:13, color:C.text, fontWeight:500 }}>{c.phone}</td>
                      <td style={{ padding:"11px 16px", borderBottom:`1px solid ${C.border}`, fontSize:13, color:c.name?C.text:C.textMuted }}>{c.name||"—"}</td>
                      <td style={{ padding:"11px 16px", borderBottom:`1px solid ${C.border}`, fontSize:12, color:C.textMuted, whiteSpace:"nowrap" }}>{c.addedAt}</td>
                      <td style={{ padding:"11px 16px", borderBottom:`1px solid ${C.border}` }}>
                        <span style={{ fontSize:11, padding:"2px 7px", borderRadius:10,
                          background:c.addedBy==="平台管理员"?C.primaryLight:"#F3F4F6",
                          color:c.addedBy==="平台管理员"?C.primary:C.textSub,
                          border:`1px solid ${c.addedBy==="平台管理员"?C.tagBorder:C.border}` }}>
                          {c.addedBy}
                        </span>
                      </td>
                      <td style={{ padding:"11px 16px", borderBottom:`1px solid ${C.border}` }}>
                        <button onClick={()=>setRemoveTarget(c)} style={{ fontSize:13, color:C.red,
                          background:"none", border:"none", cursor:"pointer", padding:0, fontFamily:"inherit" }}>移除</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
          }
        </div>

        {/* Footer */}
        <div style={{ padding:"12px 24px", borderTop:`1px solid ${C.border}`,
          display:"flex", justifyContent:"space-between", alignItems:"center",
          background:"#FAFBFF", flexShrink:0 }}>
          <span style={{ fontSize:13, color:C.textMuted }}>共 {filtered.length} 条</span>
          <button onClick={onClose} style={{ padding:"7px 20px", borderRadius:6, fontSize:13,
            border:`1px solid ${C.border}`, background:C.surface, color:C.textSub,
            cursor:"pointer", fontFamily:"inherit" }}>关闭</button>
        </div>
      </div>

      {showAdd && <AddModal storeName={store.name} onConfirm={({phone,remark})=>{ onAdd(store.id,{phone,name:remark}); setShowAdd(false); }} onCancel={()=>setShowAdd(false)}/>}
      {removeTarget && <RemoveConfirm customer={removeTarget} onConfirm={()=>{ onRemove(store.id,removeTarget.id); setRemoveTarget(null); }} onCancel={()=>setRemoveTarget(null)}/>}
    </>
  );
}

export default function StoreCustomer() {
  const [stores, setStores]       = useState(STORES);
  const [customers, setCustomers] = useState(STORE_CUSTOMERS);
  const [search, setSearch]       = useState("");
  const [filterStatus, setFilterStatus] = useState("normal");
  const [drawer, setDrawer]       = useState(null);

  const filtered = stores.filter(s => {
    const matchSearch = !search || s.name.includes(search) || s.short.includes(search);
    const matchStatus = filterStatus==="all" || s.status===filterStatus;
    return matchSearch && matchStatus;
  });

  const handleAdd = (storeId, { phone, name }) => {
    const newC = { id:`c_${Date.now()}`, phone, name,
      addedAt: new Date().toLocaleString("zh-CN",{hour12:false}).replace(/\//g,"-"),
      addedBy:"平台管理员" };
    setCustomers(prev=>({...prev,[storeId]:[...(prev[storeId]||[]),newC]}));
    setStores(prev=>prev.map(s=>s.id===storeId?{...s,customerCount:s.customerCount+1}:s));
  };

  const handleRemove = (storeId, customerId) => {
    setCustomers(prev=>({...prev,[storeId]:prev[storeId].filter(c=>c.id!==customerId)}));
    setStores(prev=>prev.map(s=>s.id===storeId?{...s,customerCount:Math.max(0,s.customerCount-1)}:s));
  };

  return (
    <div style={{ minHeight:"100vh", background:C.bg,
      fontFamily:"'PingFang SC','Microsoft YaHei',sans-serif", fontSize:14 }}>
      <style>{`
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes slideUp{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}
        @keyframes slideIn{from{transform:translateX(100%)}to{transform:translateX(0)}}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-thumb{background:#C5CEFF;border-radius:99px}
        ::-webkit-scrollbar-track{background:transparent}
      `}</style>
      <div style={{ padding:"20px 28px" }}>
        <div style={{ fontSize:13, color:C.textMuted, marginBottom:14 }}>
          <span>首页</span><span style={{margin:"0 6px"}}>/</span>
          <span>共享拍</span><span style={{margin:"0 6px"}}>/</span>
          <span style={{color:C.text}}>共享拍门店会员</span>
        </div>
        <div style={{ fontSize:18, fontWeight:700, color:C.text, marginBottom:18 }}>共享拍门店会员</div>

        {/* Search */}
        <div style={{ background:C.surface, borderRadius:8, padding:"14px 18px",
          display:"flex", alignItems:"center", gap:16, flexWrap:"wrap",
          boxShadow:C.shadow, marginBottom:16, border:`1px solid ${C.border}` }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ color:C.textSub, whiteSpace:"nowrap" }}>门店</span>
            <input value={search} onChange={e=>setSearch(e.target.value)}
              placeholder="门店简称/门店全称"
              style={{ padding:"6px 10px", borderRadius:6, border:`1px solid ${C.border}`,
                fontSize:13, color:C.text, outline:"none", width:200, fontFamily:"inherit" }}
              onFocus={e=>e.target.style.borderColor=C.primary}
              onBlur={e=>e.target.style.borderColor=C.border}/>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ color:C.textSub, whiteSpace:"nowrap" }}>门店状态</span>
            <select value={filterStatus} onChange={e=>setFilterStatus(e.target.value)}
              style={{ padding:"6px 10px", borderRadius:6, border:`1px solid ${C.border}`,
                fontSize:13, color:C.text, outline:"none", fontFamily:"inherit",
                background:C.surface, cursor:"pointer" }}>
              <option value="all">全部</option>
              <option value="normal">正常</option>
              <option value="closed">已关闭</option>
            </select>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
            <button onClick={()=>{ setSearch(""); setFilterStatus("all"); }}
              style={{ padding:"6px 16px", borderRadius:6, fontSize:13,
                border:`1px solid ${C.border}`, background:C.surface, color:C.textSub,
                cursor:"pointer", fontFamily:"inherit" }}>↺ 重置</button>
            <button style={{ padding:"6px 18px", borderRadius:6, fontSize:13, fontWeight:600,
              border:"none", background:C.primary, color:"#fff", cursor:"pointer", fontFamily:"inherit" }}>🔍 查询</button>
          </div>
        </div>

        {/* Table */}
        <div style={{ background:C.surface, borderRadius:8, overflow:"hidden",
          boxShadow:C.shadow, border:`1px solid ${C.border}` }}>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead>
              <tr style={{ background:"#F5F7FA" }}>
                {[{label:"门店全称",w:"32%"},{label:"门店简称",w:"16%"},{label:"买家客户数",w:"13%"},
                  {label:"共享拍客户数",w:"13%"},{label:"门店状态",w:"14%"},{label:"操作",w:"12%"}
                ].map(col=>(
                  <th key={col.label} style={{ padding:"11px 16px", textAlign:"left", fontSize:13,
                    fontWeight:600, color:C.textSub, borderBottom:`2px solid ${C.border}`,
                    width:col.w, whiteSpace:"nowrap" }}>{col.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(s=>{
                const isClosed = s.status==="closed";
                const cnt = (customers[s.id]||[]).length;
                return (
                  <tr key={s.id}
                    onMouseEnter={e=>Array.from(e.currentTarget.cells).forEach(td=>td.style.background="#F8F9FF")}
                    onMouseLeave={e=>Array.from(e.currentTarget.cells).forEach(td=>td.style.background="")}>
                    <td style={{ padding:"12px 16px", borderBottom:`1px solid ${C.border}`,
                      fontSize:13, color:isClosed?C.textMuted:C.text, fontWeight:500 }}>{s.name}</td>
                    <td style={{ padding:"12px 16px", borderBottom:`1px solid ${C.border}`, fontSize:13, color:C.textSub }}>{s.short}</td>
                    <td style={{ padding:"12px 16px", borderBottom:`1px solid ${C.border}` }}>
                      {isClosed ? <span style={{fontSize:13,color:C.textMuted}}>—</span>
                        : <><span style={{fontSize:15,fontWeight:700,color:C.textSub}}>{s.buyerCount}</span><span style={{fontSize:12,color:C.textMuted,marginLeft:3}}>人</span></>}
                    </td>
                    <td style={{ padding:"12px 16px", borderBottom:`1px solid ${C.border}` }}>
                      {isClosed ? <span style={{fontSize:13,color:C.textMuted}}>—</span>
                        : <div style={{display:"flex",alignItems:"center",gap:6}}>
                            <span style={{fontSize:15,fontWeight:700,color:cnt===0?C.textMuted:C.primary}}>{cnt}</span>
                            <span style={{fontSize:12,color:C.textMuted}}>人</span>
                          </div>}
                    </td>
                    <td style={{ padding:"12px 16px", borderBottom:`1px solid ${C.border}` }}>
                      <span style={{ display:"inline-flex", alignItems:"center", gap:4,
                        padding:"3px 10px", borderRadius:12, fontSize:12, fontWeight:500,
                        background:isClosed?C.redBg:C.greenBg,
                        border:`1px solid ${isClosed?C.redBdr:C.greenBdr}`,
                        color:isClosed?C.red:C.green }}>
                        <span style={{ width:5, height:5, borderRadius:"50%",
                          background:isClosed?C.red:C.green, flexShrink:0 }}/>
                        {isClosed?"关闭":"正常"}
                      </span>
                    </td>
                    <td style={{ padding:"12px 16px", borderBottom:`1px solid ${C.border}` }}>
                      <button onClick={()=>setDrawer(s)} style={{ fontSize:13, color:C.primary,
                        background:"none", border:"none", cursor:"pointer", padding:0, fontFamily:"inherit" }}>
                        查看共享拍客户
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
          💡 点击「查看共享拍客户」可查看该门店共享拍白名单，并代门店添加或移除客户
        </div>
      </div>
      {drawer && <CustomerDrawer store={drawer} customers={customers[drawer.id]||[]}
        onClose={()=>setDrawer(null)} onAdd={handleAdd} onRemove={handleRemove}/>}
    </div>
  );
}
