import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import MemberManage  from "./pages/MemberManage";
import StoreCustomer from "./pages/StoreCustomer";
import BuyerCustomer from "./pages/BuyerCustomer";

const NAV_ITEMS = [
  { path:"/member-manage",  label:"共享拍会员管理",  desc:"平台后台" },
  { path:"/store-customer", label:"共享拍门店会员",  desc:"平台后台" },
  { path:"/buyer-customer", label:"门店买家客户",    desc:"门店SaaS" },
];

const navStyle = {
  base: {
    display:"flex", flexDirection:"column", padding:"10px 20px",
    textDecoration:"none", borderRadius:6, transition:"all .15s",
    color:"#4E5969", fontSize:13,
  },
  active: {
    background:"#E6F4FF", color:"#1677FF",
  },
};

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column",
        fontFamily:"'PingFang SC','Microsoft YaHei',sans-serif" }}>

        {/* Top nav */}
        <div style={{ background:"#fff", borderBottom:"1px solid #E4E7ED",
          padding:"0 28px", display:"flex", alignItems:"center",
          height:56, gap:4, boxShadow:"0 1px 4px rgba(0,0,0,0.06)",
          position:"sticky", top:0, zIndex:100 }}>
          <div style={{ fontWeight:800, fontSize:16, color:"#1677FF",
            marginRight:24, letterSpacing:-.3 }}>私域拍</div>
          {NAV_ITEMS.map(item=>(
            <NavLink key={item.path} to={item.path}
              style={({ isActive })=>({
                ...navStyle.base,
                ...(isActive ? navStyle.active : {}),
              })}>
              <span style={{ fontWeight:500 }}>{item.label}</span>
              <span style={{ fontSize:11, opacity:.6, marginTop:1 }}>{item.desc}</span>
            </NavLink>
          ))}
        </div>

        {/* Page content */}
        <div style={{ flex:1 }}>
          <Routes>
            <Route path="/" element={<MemberManage/>}/>
            <Route path="/member-manage"  element={<MemberManage/>}/>
            <Route path="/store-customer" element={<StoreCustomer/>}/>
            <Route path="/buyer-customer" element={<BuyerCustomer/>}/>
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
