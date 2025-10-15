import { useAuth } from "../../features/auth/authHooks";
import { Link } from "react-router-dom";
import { Form, Input, Button, Typography, Alert } from "antd";
import { UserOutlined, MailOutlined, LockOutlined } from "@ant-design/icons";
import "./Signup.css";

const { Title, Text } = Typography;

export default function Signup() {
  const { signup, loading, error, message } = useAuth();

  const onFinish = (values: { name: string; email: string; password: string }) => {
    signup(values);
  };
  
  return (
    <>
      <Title level={2} className="signup-title">Sign Up</Title>
      <Text type="secondary">Create your account to get started</Text>
      <Form
        name="signup-form"
        onFinish={onFinish}
        layout="vertical"
        className="signup-form"
        autoComplete="off" 
      >
        <Form.Item
          name="name"
          label="Full Name"
          rules={[{ required: true, message: "Please enter your full name" }]}
        >
          <Input
            prefix={<UserOutlined />}
            placeholder="Full Name"
            size="large"
            autoComplete="name"
          />
        </Form.Item>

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
            placeholder="Email Address"
            size="large"
            autoComplete="new-email" 
          />
        </Form.Item>

        <Form.Item
          name="password"
          label="Password"
          rules={[
            { required: true, message: "Please enter a password" },
            { min: 6, message: "Password must be at least 6 characters" },
          ]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder="Password"
            size="large"
            autoComplete="new-password"
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
            loading={loading}
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </Button>
        </Form.Item>
      </Form>

      {error && (
        <Alert
          message="Signup Failed"
          description={error}
          type="error"
          showIcon
          className="mb-2"
        />
      )}
      {message && (
        <Alert
          message="Signup Successful"
          description={message}
          type="success"
          showIcon
          className="mb-2"
        />
      )}

      <div className="auth-link">
        <p>
          Already have an account? <Link to="/loginModal">Login here</Link>
        </p>
      </div>
    </>
  );
}
