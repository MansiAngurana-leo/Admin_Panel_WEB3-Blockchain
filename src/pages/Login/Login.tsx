import React, { useState } from 'react';
import { useAuth } from "../../features/auth/authHooks";
import { Link, useNavigate } from "react-router-dom";
import { Form, Input, Button, Typography, Alert } from "antd";
import { MailOutlined, LockOutlined } from "@ant-design/icons";
import Loader from "../../components/Loader/Loader";
import "./Login.css";

const { Title, Text } = Typography;

export default function Login() {
  const { login, loading, error } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);
  const [showTestLoader, setShowTestLoader] = useState(false);
  const navigate = useNavigate();

  // Test the loader
  const testLoader = () => {
    setShowTestLoader(true);
    setTimeout(() => setShowTestLoader(false), 3000); // Hide after 3 seconds
  };

  // Debug log when loading state changes
  React.useEffect(() => {
    console.log('Loading state changed:', loading);
  }, [loading]);

  const onFinish = async (values: { email: string; password: string }) => {
    console.log('Form submitted with values:', values);
    try {
      setFormError(null);
      console.log('Calling login API...');
      const result = await login(values).unwrap();
      console.log("Login successful:", result);
      navigate("/dashboard");
    } catch (err: any) {
      console.error("Login failed:", err);
      setFormError(err.response?.data?.message || "Login failed. Please try again.");
    }
  };

  console.log('Rendering Login component, loading:', loading);

  return (
    <div className="login-container">
      {(loading || showTestLoader) && <Loader />}
      <div className="login-card">
        <div className="login-header">
          <div className="login-icon">🔗</div>
          <Title level={2}>Welcome Back</Title>
          <Text type="secondary">Sign in to your blockchain dashboard</Text>
        </div>

        {/* Test Loader Button - Remove in production */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <Button type="dashed" onClick={testLoader}>
            Test Loader (3s)
          </Button>
        </div>

        {formError && (
          <Alert
            message="Login Failed"
            description={formError}
            type="error"
            showIcon
            className="mb-4"
          />
        )}

        <Form
          name="login-form"
          onFinish={onFinish}
          layout="vertical"
          className="login-form"
          autoComplete="off"
        >
          <Form.Item
            name="email"
            label="Email Address"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Enter a valid email address" },
            ]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="Enter your email"
              size="large"
              autoComplete="email"
            />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true, message: "Please enter your password" },
              { min: 6, message: "Password must be at least 6 characters" },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Enter your password"
              size="large"
              autoComplete="current-password"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
              loading={loading}
              className="login-button"
            >
              Log In
            </Button>
          </Form.Item>
        </Form>

        <div className="login-footer">
          <Link to="/forgot-password" className="forgot-link">
            Forgot your password?
          </Link>
          <p className="signup-text">
            Don't have an account?{' '}
            <Link to="/signup" className="signup-link">
              Sign up here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}