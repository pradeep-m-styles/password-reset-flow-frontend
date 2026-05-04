import { useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import "../App.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      return toast.warning("Enter valid email ⚠️");
    }

    setLoading(true);
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/forgot`, {
        email: cleanEmail
      });

      toast.success("If email exists, reset link sent ✅");
      setEmail("");
    } catch (err) {
      toast.error("Something went wrong ❌");
    }
    setLoading(false);
  };

  return (
    <Container className="d-flex justify-content-center align-items-center center-box">
      <Row>
        <Col>
          <Card className="p-4 card-custom" style={{ width: "400px" }}>
            <Card.Body>
              <h3 className="text-center mb-3">Forgot Password</h3>

              <Form onSubmit={handleSubmit}>
                <Form.Group>
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    value={email}
                    required
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                  />
                </Form.Group>

                <Button
                  type="submit"
                  className="w-100 mt-3 btn-custom"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Reset Link"}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}