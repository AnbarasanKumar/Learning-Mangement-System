import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

export default function LessonPlayer() {

  const { lessonId } = useParams();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLesson();
  }, [lessonId]);

  const loadLesson = async () => {
    try {
      const res = await api.get(`/lessons/${lessonId}`);
      setLesson(res.data);
    } catch (err) {
      alert("Unable to load lesson");
    } finally {
      setLoading(false);
    }
  };

  const markComplete = async () => {
    try {
      await api.post(`/lessons/${lessonId}/complete`);
      alert("Lesson marked as completed");
    } catch (err) {
      alert("Failed to mark completion");
    }
  };

  // 🔁 Convert YouTube URL to embed URL
  const getEmbedUrl = (url) => {
    if (!url) return null;

    if (url.includes("youtube.com/watch")) {
      const videoId = url.split("v=")[1];
      return `https://www.youtube.com/embed/${videoId}`;
    }

    if (url.includes("youtu.be")) {
      const videoId = url.split("youtu.be/")[1];
      return `https://www.youtube.com/embed/${videoId}`;
    }

    return url; // fallback
  };

  if (loading) return <p className="text-center mt-5">Loading lesson...</p>;
  if (!lesson) return <p className="text-danger">Lesson not found</p>;

  return (
    <div className="container mt-4">
      <h3 className="fw-bold mb-3">{lesson.title}</h3>

      {/* 🎥 IFRAME VIDEO PLAYER */}
      {lesson.videoUrl ? (
     <div className="mb-3 text-center">
        <iframe
            width="800"
            height="450"
            src={getEmbedUrl(lesson.videoUrl)}
            title="Lesson Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
        />
    </div>


      ) : (
        <p className="text-muted">No video available</p>
      )}

      <p className="mt-3 text-muted">{lesson.content}</p>

      <button className="btn btn-success mt-3" onClick={markComplete}>
        Mark as Completed
      </button>
    </div>
  );
}
