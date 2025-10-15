import  { useState } from "react";
import { useAuth } from "../../features/auth/authHooks";
import { Link } from "react-router-dom";
import { Form, Input, Button, Typography, Alert, Card } from "antd";
import "./ForgetPassword.css";

const { Title, Paragraph } = Typography;

export default function ForgetPassword() {
  const { forgotPassword, loading, error, message } = useAuth();
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    forgotPassword({ email });
  };

  return (
    <div className="forgot-password-container">
      <Card className="forgot-password-card">
        <Title level={2} className="forgot-password-title">
          Forgot Password
        </Title>
        <Paragraph className="forgot-password-description">
          Enter your email address and we'll send you a reset code.
        </Paragraph>

        <Form layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label="Email Address"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Enter a valid email address" },
            ]}
          >
            <Input
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              style={{ height: "45px", fontSize: "1rem", fontWeight: 500 }}
            >
              {loading ? "Sending..." : "Send Reset Code"}
            </Button>
          </Form.Item>
        </Form>

        {error && (
          <Alert
            message={error}
            type="error"
            showIcon
            className="mb-2"
          />
        )}

        {message && (
          <div className="success-actions">
            <Alert
              message={message}
              type="success"
              showIcon
              className="mb-2"
            />
            <div className="reset-link">
              <Link to="/reset-password">Enter Reset Code</Link>
            </div>
          </div>
        )}

        <div className="auth-link">
          <Paragraph>
            Remember your password? <Link to="/login">Login here</Link>
          </Paragraph>
        </div>
      </Card>
    </div>
  );
}
