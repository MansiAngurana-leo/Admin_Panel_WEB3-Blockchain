import React from "react";
import { useAuth } from "../../features/auth/authHooks";
import { Link } from "react-router-dom";
import { Card, Form, Input, Button, Typography, Space, message as AntMessage } from "antd";

const { Title, Text } = Typography;

export default function ResetPassword() {
  const { resetPassword, loading, error, message } = useAuth();

  const onFinish = (values: any) => {
    resetPassword(values);
  };

  // Show success/error messages as toast
  React.useEffect(() => {
    if (error) AntMessage.error(error);
    if (message) AntMessage.success(message);
  }, [error, message]);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: 20
    }}>
      <Card
        style={{ width: "100%", maxWidth: 420, borderRadius: 20, padding: 40, textAlign: "center" }}
        bodyStyle={{ padding: 0 }}
      >
        <Title level={2} style={{ marginBottom: 16 }}>Reset Password</Title>
        <Text type="secondary" style={{ display: "block", marginBottom: 24 }}>
          Enter the reset code sent to your email and your new password.
        </Text>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Email Address"
            name="email"
            rules={[{ required: true, message: "Please enter your email" }, { type: "email", message: "Invalid email" }]}
          >
            <Input placeholder="Email Address" />
          </Form.Item>

          <Form.Item
            label="Reset Code (OTP)"
            name="otp"
            rules={[{ required: true, message: "Please enter the reset code" }]}
          >
            <Input placeholder="Reset Code" />
          </Form.Item>

          <Form.Item
            label="New Password"
            name="newPassword"
            rules={[{ required: true, message: "Please enter new password" }]}
          >
            <Input.Password placeholder="New Password" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              style={{
                width: "100%",
                borderRadius: 12,
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                border: "none"
              }}
            >
              Reset Password
            </Button>
          </Form.Item>
        </Form>

        <Space direction="vertical" size="small" style={{ marginTop: 16 }}>
          <Text>
            Remember your password? <Link to="/login">Login here</Link>
          </Text>
          <Text>
            Need a new code? <Link to="/forgot-password">Resend Code</Link>
          </Text>
        </Space>
      </Card>
    </div>
  );
}
