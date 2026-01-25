import { Result, Button } from "antd";
import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Result
        status="403"
        title="403"
        subTitle="Sorry, you are not authorized to access this page."
        extra={
          <Link to="/">
            <Button type="primary">
              Go Back Home
            </Button>
          </Link>
        }
      />
    </div>
  );
}
