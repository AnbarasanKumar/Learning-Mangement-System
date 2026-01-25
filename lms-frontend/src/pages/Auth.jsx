import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Layout,
  Card,
  Form,
  Input,
  Button,
  Typography,
  Select,
  Space,
  message,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  LoginOutlined,
  UserAddOutlined,
} from "@ant-design/icons";
import api from "../api/api";

const { Title, Text } = Typography;
const { Content } = Layout;

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (values) => {
    setLoading(true);
    try {
      if (isLogin) {
        const res = await api.post("/auth/login", values);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);

        if (res.data.role === "ADMIN") navigate("/admin");
        else if (res.data.role === "INSTRUCTOR") navigate("/instructor");
        else navigate("/student");

        window.location.reload();
      } else {
        await api.post("/auth/register", {
          ...values,
          role: "STUDENT",
        });
        message.success(
          "Your student account is ready! Please login."
        );
        setIsLogin(true);
      }
    } catch (err) {
      message.error(
        err.response?.data || "Authentication failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #1677ff 0%, #69c0ff 100%)",
      }}
    >
      <Content
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 20,
        }}
      >
        <Card
          style={{ width: 420, borderRadius: 16 }}
          bordered={false}
        >
          <Space
            direction="vertical"
            size="middle"
            style={{ width: "100%", textAlign: "center" }}
          >
            <Title level={3}>
              {isLogin ? "Welcome Back 👋" : "Create Account 🚀"}
            </Title>

            <Text type="secondary">
              {isLogin
                ? "Sign in to continue learning"
                : "Join us and start learning today"}
            </Text>

            <Form
              layout="vertical"
              onFinish={submit}
              requiredMark={false}
            >
              {!isLogin && (
                <Form.Item
                  label="Full Name"
                  name="name"
                  rules={[
                    { required: true, message: "Enter your name" },
                  ]}
                >
                  <Input
                    prefix={<UserOutlined />}
                    placeholder="John Doe"
                  />
                </Form.Item>
              )}

              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Enter email" },
                  { type: "email", message: "Invalid email" },
                ]}
              >
                <Input
                  prefix={<UserOutlined />}
                  placeholder="email@example.com"
                />
              </Form.Item>

              <Form.Item
                label="Password"
                name="password"
                rules={[
                  { required: true, message: "Enter password" },
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined />}
                  placeholder="••••••••"
                />
              </Form.Item>

              {!isLogin && (
                <Form.Item label="Role">
                  <Select value="STUDENT" disabled>
                    <Select.Option value="STUDENT">
                      Student
                    </Select.Option>
                  </Select>
                </Form.Item>
              )}

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  size="large"
                  loading={loading}
                  icon={
                    isLogin ? <LoginOutlined /> : <UserAddOutlined />
                  }
                >
                  {isLogin ? "Login" : "Register"}
                </Button>
              </Form.Item>
            </Form>

            <Button
              type="link"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin
                ? "Need an account? Register"
                : "Already have an account? Login"}
            </Button>
          </Space>
        </Card>
      </Content>
    </Layout>
  );
}
