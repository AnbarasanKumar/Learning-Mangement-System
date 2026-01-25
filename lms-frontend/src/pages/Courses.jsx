import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Layout,
  Card,
  List,
  Spin,
  Empty,
  Typography,
  Space,
  Button,
} from "antd";
import {
  BookOutlined,
  PlayCircleOutlined,
} from "@ant-design/icons";
import api from "../api/api";

const { Title, Text, Paragraph } = Typography;
const { Content } = Layout;

export default function CourseLessons() {
  const { courseId } = useParams();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLessons();
  }, []);

  const loadLessons = async () => {
    try {
      const res = await api.get(`/lessons/course/${courseId}`);
      setLessons(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout style={{ background: "#fff" }}>
      <Content style={{ padding: "40px" }}>

        {/* HEADER */}
        <Space direction="vertical" size={0} style={{ marginBottom: 30 }}>
          <Title level={3}>
            <BookOutlined style={{ color: "#1677ff", marginRight: 8 }} />
            Course Lessons
          </Title>
          <Text type="secondary">
            Select a lesson to start learning
          </Text>
        </Space>

        {/* LOADING */}
        {loading && (
          <div style={{ textAlign: "center", padding: 60 }}>
            <Spin size="large" />
          </div>
        )}

        {/* EMPTY */}
        {!loading && lessons.length === 0 && (
          <Empty description="No lessons available for this course" />
        )}

        {/* LESSON LIST */}
        {!loading && lessons.length > 0 && (
          <List
            grid={{ gutter: 24, xs: 1, sm: 1, md: 2 }}
            dataSource={lessons}
            renderItem={(l, index) => (
              <List.Item>
                <Card
                  hoverable
                  title={
                    <Space>
                      <PlayCircleOutlined style={{ color: "#52c41a" }} />
                      <span>
                        Lesson {index + 1}: {l.title}
                      </span>
                    </Space>
                  }
                >
                  <Paragraph
                    ellipsis={{ rows: 3 }}
                    type="secondary"
                  >
                    {l.content}
                  </Paragraph>

                  {/* OPTIONAL ACTIONS */}
                  <div style={{ marginTop: 16 }}>
                    <Link to={`/lessons/${l.id}`}>
                      <Button type="primary" block>
                        Watch Lesson
                      </Button>
                    </Link>
                  </div>
                </Card>
              </List.Item>
            )}
          />
        )}

      </Content>
    </Layout>
  );
}
