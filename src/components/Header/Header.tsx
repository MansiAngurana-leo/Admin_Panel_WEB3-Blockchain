import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "../../Hooks";
import { Button, Dropdown, Menu, Typography } from "antd";
import { DownOutlined } from "@ant-design/icons";
import "./Header.css";

const { Text } = Typography;

const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const token = useAppSelector((state) => state.auth.token);
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const userMenu = (
    <Menu>
      <Menu.Item key="logout">
        <Button type="text" onClick={handleLogout} style={{ width: "100%" }}>
          Logout
        </Button>
      </Menu.Item>
    </Menu>
  );

  return (
    <header className="app-header">
      <div className="header-left">
        <Link to="/dashboard" className="brand">
          <span className="brand-icon">🔗</span>
          <span className="brand-text"> Dashboard</span>
        </Link>
      </div>

      {/* <div className="header-center">
        {token && (
          <>
            <Link to="/dashboard" className="nav-link">
              Dashboard
            </Link>
            <Link to="/blockchain" className="nav-link">
              Blockchain
            </Link>
          </>
        )}
      </div> */}

      <div className="header-right">
        {token ? (
          <Dropdown overlay={userMenu} placement="bottomRight">
            <Button type="text">
              <Text strong style={{ color: "#fff" }}>
                {user?.name || user?.email || "User"} <DownOutlined />
              </Text>
            </Button>
          </Dropdown>
        ) : (
          <div className="auth-links">
            <Link to="/login" className="auth-link">
              Login
            </Link>
            <Link to="/signup" className="auth-link">
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
