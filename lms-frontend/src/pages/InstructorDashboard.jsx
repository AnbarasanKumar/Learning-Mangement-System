import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  Row,
  Col,
  Typography,
  Form,
  Input,
  Button,
  Table,
  Progress,
  Tag,
  Spin,
  message,
  Empty,
} from "antd";
import {
  PlusOutlined,
  BookOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import api from "../api/api";

const { Title, Text } = Typography;
const { TextArea } = Input;

export default function InstructorDashboard() {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form] = Form.useForm();

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [courseRes, enrollRes] = await Promise.all([
        api.get("/courses/my"),
        api.get("/enrollments/instructor"),
      ]);

      setCourses(courseRes.data || []);
      setEnrollments(enrollRes.data || []);
    } catch (err) {
      console.error(err);
      message.error("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  const createCourse = async (values) => {
    try {
      await api.post("/courses", values);
      message.success("Course created successfully");
      form.resetFields();
      loadDashboard();
    } catch (err) {
      console.error(err);
      message.error("Failed to create course");
    }
  };

  /* ✅ FIXED FILTER (DTO BASED) */
  const getEnrollmentsByCourse = (courseId) =>
    (enrollments || []).filter(
      (e) => e.courseId === courseId
    );

  /* ✅ FIXED COLUMNS (DTO BASED) */
  const enrollmentColumns = [
    {
      title: "Student Name",
      dataIndex: "studentName",
      key: "studentName",
      render: (name) => <Text strong>{name}</Text>,
    },
    {
      title: "Progress",
      key: "progress",
      render: (_, record) => (
        <Progress
          percent={record.progress || 0}
          size="small"
          status={record.progress === 100 ? "success" : "active"}
        />
      ),
    },
    {
      title: "Status",
      key: "status",
      render: (_, record) => (
        <Tag color={record.progress === 100 ? "success" : "warning"}>
          {record.progress === 100 ? "Completed" : "In Progress"}
        </Tag>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      {/* HEADER */}
      <Title level={3} style={{ color: "#1677ff" }}>
        🎓 Instructor Dashboard
      </Title>
      <Text type="secondary">
        Manage courses & track student progress
      </Text>

      <Row gutter={24} style={{ marginTop: 24 }}>
        {/* CREATE COURSE */}
        <Col lg={8}>
          <Card
            title={
              <>
                <PlusOutlined /> Create New Course
              </>
            }
          >
            <Form
              form={form}
              layout="vertical"
              onFinish={createCourse}
            >
              <Form.Item
                name="title"
                label="Course Title"
                rules={[{ required: true, message: "Enter course title" }]}
              >
                <Input placeholder="Course Title" />
              </Form.Item>

              <Form.Item
                name="description"
                label="Course Description"
                rules={[{ required: true, message: "Enter description" }]}
              >
                <TextArea rows={3} placeholder="Course Description" />
              </Form.Item>

              <Button type="primary" htmlType="submit" block>
                Create Course
              </Button>
            </Form>
          </Card>
        </Col>

        {/* COURSES LIST */}
        <Col lg={16}>
          {loading ? (
            <div style={{ textAlign: "center", padding: 60 }}>
              <Spin size="large" />
            </div>
          ) : courses.length === 0 ? (
            <Empty description="No courses created yet" />
          ) : (
            courses.map((course) => {
              const courseEnrollments =
                getEnrollmentsByCourse(course.id);

              return (
                <Card
                  key={course.id}
                  style={{ marginBottom: 16 }}
                  title={
                    <>
                      <BookOutlined /> {course.title}
                    </>
                  }
                  extra={
                    <Link
                      to={`/instructor/courses/${course.id}/lessons`}
                    >
                      <Button type="link">Manage</Button>
                    </Link>
                  }
                >
                  <Text type="secondary">
                    {course.description}
                  </Text>

                  <div style={{ marginTop: 16 }}>
                    <Title level={5}>
                      <TeamOutlined /> Students (
                      {courseEnrollments.length})
                    </Title>

                    {courseEnrollments.length === 0 ? (
                      <Text type="secondary">
                        No students enrolled yet
                      </Text>
                    ) : (
                      <Table
                        rowKey="id"
                        columns={enrollmentColumns}
                        dataSource={courseEnrollments}
                        pagination={false}
                        size="small"
                      />
                    )}
                  </div>
                </Card>
              );
            })
          )}
        </Col>
      </Row>
    </div>
  );
}
