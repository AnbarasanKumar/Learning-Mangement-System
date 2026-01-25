import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Layout,
  Card,
  Row,
  Col,
  Button,
  Badge,
  Spin,
  Empty,
  Typography,
  Space,
} from "antd";
import {
  BookOutlined,
  ReadOutlined,
  PlayCircleOutlined,
} from "@ant-design/icons";
import api from "../api/api";

const { Title, Text } = Typography;
const { Content } = Layout;

export default function StudentDashboard() {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([loadCourses(), loadEnrollments()]).finally(() =>
      setLoading(false)
    );
  }, []);

  /* ================= LOAD DATA ================= */
  const loadCourses = async () => {
    const res = await api.get("/courses/approved");
    setCourses(res.data || []);
  };

  const loadEnrollments = async () => {
    const res = await api.get("/enrollments/student");
    setEnrollments(res.data || []);
  };

  /* ================= ENROLL ================= */
  const enroll = async (courseId) => {
    if (isEnrolled(courseId)) return;
    try {
      await api.post("/enrollments", { courseId });
      loadEnrollments();
    } catch {
      alert("Enrollment failed");
    }
  };

  /* ================= FIXED (DTO BASED) ================= */
  const isEnrolled = (courseId) =>
    (enrollments || []).some((e) => e.courseId === courseId);

  return (
    <Layout style={{ background: "#fff" }}>
      <Content style={{ padding: "40px" }}>

        {/* HEADER */}
        <Space orientation="vertical" size={0} style={{ marginBottom: 40 }}>
          <Title level={2}>
            <BookOutlined style={{ color: "#1677ff", marginRight: 8 }} />
            Student Dashboard
          </Title>
          <Text type="secondary">
            Explore courses and continue your learning journey
          </Text>
        </Space>

        {/* AVAILABLE COURSES */}
        <Space align="center" style={{ marginBottom: 20 }}>
          <Title level={4} style={{ margin: 0 }}>
            <ReadOutlined /> Available Courses
          </Title>
          <Badge count={courses.length} />
        </Space>

        {loading ? (
          <div style={{ textAlign: "center", padding: 50 }}>
            <Spin size="large" />
          </div>
        ) : courses.length === 0 ? (
          <Empty description="No approved courses available" />
        ) : (
          <Row gutter={[24, 24]}>
            {courses.map((c) => (
              <Col xs={24} md={12} lg={8} key={c.id}>
                <Card
                  hoverable
                  style={{ height: "100%" }}
                  actions={[
                    <Button
                      type={isEnrolled(c.id) ? "default" : "primary"}
                      disabled={isEnrolled(c.id)}
                      onClick={() => enroll(c.id)}
                    >
                      {isEnrolled(c.id) ? "Enrolled" : "Enroll Now"}
                    </Button>,
                  ]}
                >
                  <Title level={5}>{c.title}</Title>
                  <Text type="secondary">
                    Learn from expert instructors at your own pace.
                  </Text>
                </Card>
              </Col>
            ))}
          </Row>
        )}

        {/* MY ENROLLED COURSES */}
        <div style={{ marginTop: 50 }}>
          <Space align="center" style={{ marginBottom: 20 }}>
            <Title level={4} style={{ margin: 0 }}>
              <PlayCircleOutlined /> My Enrolled Courses
            </Title>
            <Badge count={enrollments.length} color="green" />
          </Space>

          {enrollments.length === 0 ? (
            <Empty description="You haven’t enrolled in any courses yet." />
          ) : (
            <Row gutter={[24, 24]}>
              {enrollments.map((e) => (
                <Col xs={24} md={12} lg={8} key={e.id}>
                  <Card hoverable>
                    <Title level={5}>{e.courseTitle}</Title>

                    <Text type="secondary">
                      Continue learning and track your progress.
                    </Text>

                    <div style={{ marginTop: 16 }}>
                      <Link to={`/courses/${e.courseId}/lessons`}>
                        <Button type="primary" block>
                          Go to Lessons
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </div>

      </Content>
    </Layout>
  );
}
