import React from "react";
import { Modal, Form, Input, Button } from "antd";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/authHooks"; 
import "./Login.css";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ open, onClose }) => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (values: { email: string; password: string }) => {
    try {
      await login(values).unwrap();
      onClose(); 
      navigate("/dashboard"); 
    } catch (err: any) {
      console.error("Login failed:", err);
    }
    if (isLoading) {
    return <Loader />;
  }

  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      centered
      width={400}
    >
      <h2 style={{ textAlign: "center" }}>Login</h2>
      <Form layout="vertical" onFinish={handleLogin}> 
        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, message: "Please enter your email" }]}
        >
          <Input placeholder="Enter your email" autoComplete="off" />
        </Form.Item>
        <Form.Item
          name="password"
          label="Password"
          rules={[{ required: true, message: "Please enter your password" }]}
        >
          <Input.Password placeholder="Enter your password" />
        </Form.Item>
        <Button className={"login-btn"} type="primary" htmlType="submit" block>
          Login
        </Button>
      </Form>
    </Modal>
  );
};

export default LoginModal;
