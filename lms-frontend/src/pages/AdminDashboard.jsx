import { useEffect, useState } from "react";
import {
  Card,
  Table,
  Input,
  Button,
  Tag,
  Spin,
  Row,
  Col,
  Typography,
  Avatar,
  message,
} from "antd";
import {
  SafetyCertificateOutlined,
  PlaySquareOutlined,
  HourglassOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import api from "../api/api";

const { Title, Text } = Typography;
const { Search } = Input;

export default function AdminDashboard() {
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourses();
  }, []);

  /* ================= LOAD COURSES ================= */
  const loadCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get("/courses");
      setCourses(res.data || []);
    } catch (error) {
      console.error(error);
      message.error("Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  /* ================= APPROVE COURSE ================= */
  const approve = async (id) => {
    try {
      await api.put(`/courses/approve/${id}`);
      setCourses((prev) =>
        prev.map((c) =>
          c.id === id ? { ...c, approved: true } : c
        )
      );
      message.success("Course approved successfully");
    } catch (error) {
      console.error(error);
      message.error("Error approving course");
    }
  };

  /* ================= SEARCH FILTER ================= */
  const filteredCourses = courses.filter((c) =>
    c.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  /* ================= TABLE COLUMNS ================= */
  const columns = [
    {
      title: "Course",
      dataIndex: "title",
      key: "title",
      render: (_, c) => (
        <>
          <Text strong>{c.title}</Text>
          <br />
          <Text type="secondary">ID #{c.id}</Text>
        </>
      ),
    },
    {
      title: "Instructor",
      key: "instructor",
      render: (_, c) => (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Avatar style={{ backgroundColor: "#1677ff" }}>
            {c.instructorName?.charAt(0) || "?"}
          </Avatar>
          <Text>{c.instructorName || "Unknown"}</Text>
        </div>
      ),
    },
    {
      title: "Status",
      key: "approved",
      render: (_, c) =>
        c.approved ? (
          <Tag icon={<CheckCircleOutlined />} color="success">
            Live
          </Tag>
        ) : (
          <Tag icon={<ClockCircleOutlined />} color="warning">
            Pending
          </Tag>
        ),
    },
    {
      title: "Action",
      key: "action",
      align: "center",
      render: (_, c) =>
        !c.approved ? (
          <Button type="primary" onClick={() => approve(c.id)}>
            Approve
          </Button>
        ) : (
          <Button disabled>Approved</Button>
        ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      {/* HEADER */}
      <Title level={3}>
        <SafetyCertificateOutlined
          style={{ color: "#1677ff", marginRight: 8 }}
        />
        Admin Control Panel
      </Title>
      <Text type="secondary">
        Review and approve instructor course submissions
      </Text>

      {/* STATS */}
      <Row gutter={16} style={{ marginTop: 24 }}>
        <Col md={8}>
          <Card>
            <PlaySquareOutlined
              style={{ fontSize: 28, color: "#1677ff" }}
            />
            <Text type="secondary" style={{ display: "block" }}>
              Total Courses
            </Text>
            <Title level={4}>{courses.length}</Title>
          </Card>
        </Col>

        <Col md={8}>
          <Card>
            <HourglassOutlined
              style={{ fontSize: 28, color: "#faad14" }}
            />
            <Text type="secondary" style={{ display: "block" }}>
              Pending Approval
            </Text>
            <Title level={4}>
              {courses.filter((c) => !c.approved).length}
            </Title>
          </Card>
        </Col>
      </Row>

      {/* SEARCH */}
      <Card style={{ marginTop: 24 }}>
        <Search
          placeholder="Search courses by title..."
          allowClear
          prefix={<SearchOutlined />}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Card>

      {/* TABLE */}
      <Card style={{ marginTop: 24 }}>
        {loading ? (
          <div style={{ textAlign: "center", padding: 40 }}>
            <Spin size="large" />
            <p style={{ marginTop: 12 }}>Loading courses...</p>
          </div>
        ) : (
          <Table
            rowKey="id"
            columns={columns}
            dataSource={filteredCourses}
            pagination={{ pageSize: 5 }}
            locale={{ emptyText: "No courses found" }}
          />
        )}
      </Card>
    </div>
  );
}
