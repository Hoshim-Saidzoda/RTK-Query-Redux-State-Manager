import React from "react";
import { BrowserRouter, Routes, Route, useLocation, Link } from "react-router-dom";
import { Menu, Layout } from "antd";
import Categories from "./pages/Categories";
import InfoPage from "./pages/infoPage";
import ToDo from "./pages/ToDo";

const { Header, Content } = Layout;

function App() {
  const location = useLocation();
  
  return (
    <Layout>
      <Header>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
        >
          <Menu.Item key="/">
            <Link to="/">Categories</Link>
          </Menu.Item>
          <Menu.Item key="/ToDo">
            <Link to="/ToDo">ToDo</Link>
          </Menu.Item>
        </Menu>
      </Header>

      <Content style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Categories />} />
          <Route path="/ToDo" element={<ToDo />} />
          <Route path="/info/:id" element={<InfoPage />} />
        </Routes>
      </Content>
    </Layout>
  );
}

export default function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
