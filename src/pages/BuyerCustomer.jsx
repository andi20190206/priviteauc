import { useState } from "react";

const INIT_CUSTOMERS = [
  { id:1, name:"张伟",   phone:"138****8801", level:"高", intend:"奥迪 A6L",    follow:"粤A 88888",  status:"跟进中", sales:"李明", created:"2025-11-02", shared:true  },
  { id:2, name:"刘洋",   phone:"139****2233", level:"中", intend:"宝马 5系",    follow:"粤B 12345",  status:"已成交", sales:"王芳", created:"2025-11-08", shared:false },
  { id:3, name:"陈静",   phone:"136****5566", level:"高", intend:"奔驰 C级",    follow:"—",          status:"待跟进", sales:"李明", created:"2025-11-15", shared:true  },
  { id:4, name:"赵磊",   phone:"187****7788", level:"低", intend:"大众 途观",   follow:"粤C 55566",  status:"跟进中", sales:"赵强", created:"2025-11-20", shared:false },
  { id:5, name:"孙丽",   phone:"152****3344", level:"中", intend:"丰田 凯美瑞", follow:"—",          status:"已流失", sales:"王芳", created:"2025-11-25", shared:false },
  { id:6, name:"周建国", phone:"133****9900", level:"高", intend:"保时捷 卡宴", follow:"粤D 11122",  status:"跟进中", sales:"李明", created:"2025-12-01", shared:true  },
  { id:7, name:"吴梅",   phone:"177****6677", level:"中", intend:"本田 雅阁",   follow:"—",          status:"待跟进", sales:"赵强", created:"2025-12-05", shared:false },
  { id:8, name:"郑浩",   phone:"158****4455", level:"低", intend:"日产 天籁",   follow:"粤A 33344",  status:"跟进中", sales:"王芳", created:"2025-12-08", shared:true  },
];

const C = {
  brand:"#D0234A", brandHov:"#B01E3E",
  primary:"#1B2559",
  bg:"#F5F6FA", surface:"#FFFFFF",
  border:"#E8EAF0", text:"#1B2559", textSub:"#5A6282", textMuted:"#9AA0BA",
  tag:"#EEF1FF", tagBorder:"#C5CEFF",
  green:"#0E9F6E", greenBg:"#ECFDF5", greenBdr:"#A7F3D0",
  orange:"#D97706", orangeBg:"#FFFBEB",
  red:"#DC2626", redBg:"#FEF2F2",
  shadow:"0 2px 12px rgba(27,37,89,0.08)",
  modalShadow:"0 12px 40px rgba(27,37,89,0.16)",
};

const statusColors = {
  "跟进中":{ bg:"#EFF6FF", color:"#1D4ED8", border:"#BFDBFE" },
  "已成交":{ bg:C.greenBg, color:C.green,   border:C.greenBdr },
  "待跟进":{ bg:C.orangeBg,color:C.orange,  border:"#FDE68A" },
  "已流失":{ bg:"#F3F4F6", color:"#6B7280", border:"#D1D5DB" },
};
const levelColors = {
  "高":{ bg:"#FEF3C7", color:"#B45309", border:"#FDE68A" },
  "中":{ bg:"#DBEAFE", color:"#1D4ED8", border:"#BFDBFE" },
  "低":{ bg:"#F3F4F6", color:"#6B7280", border:"#D1D5DB" },
};

function Badge({ text, style }) {
  return (
    <span style={{ display:"inline-flex", alignItems:"center", padding:"2px 8px",
      borderRadius:12, fontSize:12, fontWeight:500,
      border:`1px solid ${style.border}`, background:style.bg, color:style.color, whiteSpace:"nowrap" }}>
      {text}
    </span>
  );
}

function Toggle({ on, onChange }) {
  return (
    <div onClick={()=>onChange(!on)} style={{ width:40, height:22, borderRadius:11,
      background:on?C.green:"#D1D5DB", position:"relative", cursor:"pointer",
      transition:"background .2s", flexShrink:0 }}>
      <div style={{ position:"absolute", top:3, left:on?20:3, width:16, height:16,
        borderRadius:"50%", background:"#fff", transition:"left .2s",
        boxShadow:"0 1px 4px rgba(0,0,0,0.18)" }}/>
    </div>
  );
}

function ConfirmModal({ customer, action, onConfirm, onCancel }) {
  const isOpen = action==="open";
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(27,37,89,0.4)",
      display:"flex", alignItems:"center", justifyContent:"center",
      zIndex:1000, backdropFilter:"blur(2px)", animation:"fadeIn .15s ease" }}>
      <div style={{ width:420, background:C.surface, borderRadius:12,
        boxShadow:C.modalShadow, animation:"slideUp .2s cubic-bezier(.34,1.1,.64,1)",
        fontFamily:"'PingFang SC','Microsoft YaHei',sans-serif", overflow:"hidden" }}>
        <div style={{ height:4, background:isOpen?C.green:C.red }}/>
        <div style={{ padding:"24px 28px 20px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
            <div style={{ width:36, height:36, borderRadius:"50%", flexShrink:0,
              background:isOpen?C.greenBg:C.redBg,
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>
              {isOpen?"✓":"!"}
            </div>
            <div>
              <div style={{ fontSize:15, fontWeight:700, color:C.text }}>
                {isOpen?"开通共享拍查看权限":"关闭共享拍查看权限"}
              </div>
              <div style={{ fontSize:13, color:C.textSub, marginTop:2 }}>
                客户：{customer.name}（{customer.phone}）
              </div>
            </div>
          </div>
          <div style={{ padding:"12px 14px", borderRadius:8,
            background:isOpen?C.greenBg:C.redBg,
            border:`1px solid ${isOpen?C.greenBdr:"#FECACA"}`,
            fontSize:13, color:C.textSub, lineHeight:1.7 }}>
            {isOpen
              ?"开通后，该客户使用绑定手机号登录共享拍小程序，即可查看本门店的上拍车源。"
              :"关闭后，该客户将无法查看本门店车源。已参与的竞拍订单不受影响。"}
          </div>
        </div>
        <div style={{ padding:"12px 28px 20px", display:"flex", justifyContent:"flex-end", gap:10 }}>
          <button onClick={onCancel} style={{ padding:"7px 20px", borderRadius:7, fontSize:13,
            border:`1.5px solid ${C.border}`, background:C.surface, color:C.textSub,
            cursor:"pointer", fontFamily:"inherit", transition:"all .14s" }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor=C.primary; e.currentTarget.style.color=C.primary; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor=C.border; e.currentTarget.style.color=C.textSub; }}>取消</button>
          <button onClick={onConfirm} style={{ padding:"7px 22px", borderRadius:7, fontSize:13, fontWeight:600,
            border:"none", cursor:"pointer", fontFamily:"inherit",
            background:isOpen?C.green:C.red, color:"#fff", transition:"opacity .14s" }}
            onMouseEnter={e=>e.currentTarget.style.opacity=".85"}
            onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
            确认{isOpen?"开通":"关闭"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BuyerCustomer() {
  const [customers, setCustomers]   = useState(INIT_CUSTOMERS);
  const [searchUser, setSearchUser] = useState("");
  const [filterShared, setFilterShared] = useState("all");
  const [confirm, setConfirm]       = useState(null);

  const totalShared = customers.filter(c=>c.shared).length;
  const filtered = customers.filter(c => {
    const matchUser   = !searchUser || c.name.includes(searchUser) || c.phone.includes(searchUser);
    const matchShared = filterShared==="all" || (filterShared==="on"&&c.shared) || (filterShared==="off"&&!c.shared);
    return matchUser && matchShared;
  });

  const handleConfirm = () => {
    setCustomers(cs=>cs.map(c=>c.id===confirm.customer.id?{...c,shared:!c.shared}:c));
    setConfirm(null);
  };

  return (
    <div style={{ minHeight:"100vh", background:C.bg,
      fontFamily:"'PingFang SC','Microsoft YaHei',sans-serif" }}>
      <style>{`
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes slideUp{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}
        ::-webkit-scrollbar{height:4px;width:4px}
        ::-webkit-scrollbar-thumb{background:#C5CEFF;border-radius:99px}
        ::-webkit-scrollbar-track{background:transparent}
        tr:hover td{background:#F8F9FF !important}
      `}</style>

      {/* Nav */}
      <div style={{ background:C.surface, borderBottom:`1px solid ${C.border}`,
        padding:"0 24px", display:"flex", alignItems:"center",
        height:52, gap:32, boxShadow:"0 1px 4px rgba(27,37,89,0.06)" }}>
        <div style={{ fontWeight:800, fontSize:15, color:C.brand, letterSpacing:-.3 }}>唯普汽车</div>
        {["首页","采购管理","销售管理","综合管理","工作安排","查维保"].map((t,i)=>(
          <span key={t} style={{ fontSize:14, cursor:"pointer", padding:"0 2px",
            color:i===2?C.brand:C.textSub,
            borderBottom:i===2?`2px solid ${C.brand}`:"2px solid transparent",
            lineHeight:"52px", transition:"color .15s" }}>{t}</span>
        ))}
        <div style={{ marginLeft:"auto", fontSize:13, color:C.textSub }}>演示门店 - 高级评估师 · 小示</div>
      </div>

      <div style={{ padding:"20px 24px" }}>
        {/* Tabs */}
        <div style={{ display:"flex", gap:0, borderBottom:`2px solid ${C.border}`, marginBottom:20 }}>
          {["买家客户","上拍车辆","摄合议价","保留价"].map((t,i)=>(
            <div key={t} style={{ padding:"9px 22px", fontSize:14, cursor:"pointer",
              color:i===0?C.brand:C.textSub,
              borderBottom:i===0?`2px solid ${C.brand}`:"2px solid transparent",
              marginBottom:"-2px", fontWeight:i===0?600:400, transition:"color .14s" }}>{t}</div>
          ))}
        </div>

        {/* Search */}
        <div style={{ background:C.surface, borderRadius:10, padding:"16px 20px",
          boxShadow:C.shadow, marginBottom:16,
          display:"flex", alignItems:"center", gap:20, flexWrap:"wrap" }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ fontSize:13, color:C.textSub, whiteSpace:"nowrap" }}>用户：</span>
            <input value={searchUser} onChange={e=>setSearchUser(e.target.value)}
              placeholder="请输入用户名或者手机号"
              style={{ padding:"7px 12px", borderRadius:6, border:`1px solid ${C.border}`,
                fontSize:13, color:C.text, outline:"none", width:200, fontFamily:"inherit" }}
              onFocus={e=>e.target.style.borderColor=C.brand}
              onBlur={e=>e.target.style.borderColor=C.border}/>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ fontSize:13, color:C.textSub, whiteSpace:"nowrap" }}>共享拍权限：</span>
            <div style={{ display:"flex", borderRadius:6, overflow:"hidden", border:`1px solid ${C.border}` }}>
              {[["all","不限"],["on","已开通"],["off","未开通"]].map(([val,label])=>(
                <button key={val} onClick={()=>setFilterShared(val)}
                  style={{ padding:"6px 12px", fontSize:12, border:"none", cursor:"pointer",
                    fontFamily:"inherit", transition:"all .14s",
                    background:filterShared===val?C.brand:C.surface,
                    color:filterShared===val?"#fff":C.textSub,
                    fontWeight:filterShared===val?600:400 }}>{label}</button>
              ))}
            </div>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", gap:10 }}>
            <button onClick={()=>{ setSearchUser(""); setFilterShared("all"); }}
              style={{ padding:"7px 16px", borderRadius:6, fontSize:13,
                border:`1px solid ${C.border}`, background:C.surface, color:C.textSub,
                cursor:"pointer", fontFamily:"inherit" }}>重置</button>
            <button style={{ padding:"7px 20px", borderRadius:6, fontSize:13, fontWeight:600,
              border:"none", background:C.brand, color:"#fff", cursor:"pointer", fontFamily:"inherit" }}>搜索</button>
            <button style={{ padding:"7px 20px", borderRadius:6, fontSize:13, fontWeight:600,
              border:"none", background:C.primary, color:"#fff", cursor:"pointer", fontFamily:"inherit" }}>新增</button>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:12,
          padding:"8px 14px", background:"#FFFBEB", borderRadius:8, border:`1px solid #FDE68A` }}>
          <span style={{ fontSize:13, color:"#92400E", fontWeight:500 }}>共享拍权限已开通：</span>
          <span style={{ fontSize:14, fontWeight:700, color:"#B45309" }}>{totalShared}</span>
          <span style={{ fontSize:13, color:"#92400E" }}>人 / 共 {customers.length} 位客户</span>
          <span style={{ fontSize:12, color:"#D97706", marginLeft:8 }}>· 开通后客户登录共享拍小程序即可查看本门店车源</span>
        </div>

        {/* Table */}
        <div style={{ background:C.surface, borderRadius:10, boxShadow:C.shadow, overflow:"hidden" }}>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead>
              <tr style={{ background:"#F5F6FA" }}>
                {[{label:"客户信息",w:"14%"},{label:"客户等级",w:"8%"},{label:"意向车辆",w:"13%"},
                  {label:"跟进车牌",w:"11%"},{label:"状态",w:"9%"},{label:"销售员",w:"8%"},
                  {label:"创建时间",w:"11%"},{label:"共享拍权限",w:"11%",highlight:true},{label:"操作",w:"8%"}
                ].map(col=>(
                  <th key={col.label} style={{ padding:"11px 14px", textAlign:"left", fontSize:13,
                    fontWeight:600,
                    color:col.highlight?C.brand:C.textSub,
                    borderBottom:`2px solid ${col.highlight?C.brand:C.border}`,
                    width:col.w,
                    background:col.highlight?"#FFF5F7":"#F5F6FA",
                    whiteSpace:"nowrap" }}>{col.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length===0
                ? <tr><td colSpan={9} style={{ padding:"60px 0", textAlign:"center", color:C.textMuted, fontSize:14 }}>无匹配数据</td></tr>
                : filtered.map(c=>(
                  <tr key={c.id} style={{ transition:"background .12s" }}>
                    <td style={{ padding:"12px 14px", borderBottom:`1px solid ${C.border}` }}>
                      <div style={{ fontSize:13, fontWeight:600, color:C.text }}>{c.name}</div>
                      <div style={{ fontSize:12, color:C.textMuted, marginTop:2 }}>{c.phone}</div>
                    </td>
                    <td style={{ padding:"12px 14px", borderBottom:`1px solid ${C.border}` }}>
                      <Badge text={c.level} style={levelColors[c.level]||levelColors["低"]}/>
                    </td>
                    <td style={{ padding:"12px 14px", borderBottom:`1px solid ${C.border}`, fontSize:13, color:C.textSub }}>{c.intend}</td>
                    <td style={{ padding:"12px 14px", borderBottom:`1px solid ${C.border}`, fontSize:13, color:C.textSub }}>{c.follow}</td>
                    <td style={{ padding:"12px 14px", borderBottom:`1px solid ${C.border}` }}>
                      <Badge text={c.status} style={statusColors[c.status]||statusColors["待跟进"]}/>
                    </td>
                    <td style={{ padding:"12px 14px", borderBottom:`1px solid ${C.border}`, fontSize:13, color:C.textSub }}>{c.sales}</td>
                    <td style={{ padding:"12px 14px", borderBottom:`1px solid ${C.border}`, fontSize:12, color:C.textMuted }}>{c.created}</td>
                    <td style={{ padding:"12px 14px", borderBottom:`1px solid ${C.border}`, background:"#FEFBFC" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <Toggle on={c.shared} onChange={()=>setConfirm({customer:c,action:c.shared?"close":"open"})}/>
                        <span style={{ fontSize:12, color:c.shared?C.green:C.textMuted, fontWeight:c.shared?500:400 }}>
                          {c.shared?"已开通":"未开通"}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding:"12px 14px", borderBottom:`1px solid ${C.border}` }}>
                      <button style={{ fontSize:13, color:C.brand, background:"none", border:"none",
                        cursor:"pointer", padding:0, fontFamily:"inherit" }}>详情</button>
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
          <div style={{ padding:"12px 20px", display:"flex", alignItems:"center",
            justifyContent:"space-between", borderTop:`1px solid ${C.border}`, background:"#FAFBFF" }}>
            <span style={{ fontSize:13, color:C.textMuted }}>共 {filtered.length} 条</span>
            <div style={{ display:"flex", gap:4 }}>
              {[1,2,3].map(p=>(
                <button key={p} style={{ width:32, height:32, borderRadius:6, fontSize:13,
                  border:`1px solid ${p===1?C.brand:C.border}`,
                  background:p===1?C.brand:C.surface, color:p===1?"#fff":C.textSub,
                  cursor:"pointer", fontFamily:"inherit" }}>{p}</button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginTop:14, padding:"8px 14px", background:"#FFFBEB", borderRadius:8,
          border:`1px solid #FDE68A`, fontSize:12, color:"#92400E" }}>
          ℹ️ 共享拍权限功能仅对已开通共享拍的门店可见。
        </div>
      </div>

      {confirm && <ConfirmModal customer={confirm.customer} action={confirm.action}
        onConfirm={handleConfirm} onCancel={()=>setConfirm(null)}/>}
    </div>
  );
}
