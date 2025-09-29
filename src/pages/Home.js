import React from "react";
import { useSelector } from "react-redux";
import { Container, Row, Col, Card, Button, ListGroup } from "react-bootstrap";
import { FaUsers, FaList, FaCogs, FaChartLine, FaBell } from "react-icons/fa";

function Home() {
    const { user } = useSelector((state) => state.auth);

    return (
        <Container fluid>
            {/* Welcome Section */}
            <Row className="mb-4">
                <Col>
                    <Card
                        className="shadow-sm border-0 text-center"
                        style={{
                            borderRadius: "20px",
                            background: "linear-gradient(135deg, #5F7AA2, #6c8dbf)",
                            color: "white",
                        }}
                    >
                        <Card.Body className="p-5">
                            <h1 className="fw-bold mb-3">Welcome to Dashboard</h1>
                            {user?.name && (
                                <h3>
                                    Heyy, <span style={{ color: "#FFD700" }}>{user.name}</span> 👋
                                </h3>
                            )}
                            <p className="mb-0">
                                Manage your data, track stats, and explore features from here.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Quick Actions */}
            <Row className="g-4 mb-4">
                <Col md={4}>
                    <Card className="border-0 shadow-lg h-100" style={{ borderRadius: "15px" }}>
                        <Card.Body className="text-center p-4 d-flex flex-column justify-content-between">
                            <FaUsers size={45} color="#5F7AA2" className="mb-3" />
                            <h5 className="fw-bold">Manage Users</h5>
                            <p className="text-muted flex-grow-1">
                                Add, update, and remove users easily.
                            </p>
                            <Button style={{ backgroundColor: "#5F7AA2", border: "none", borderRadius: "10px" }}>
                                Go to Users
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={4}>
                    <Card className="border-0 shadow-lg h-100" style={{ borderRadius: "15px" }}>
                        <Card.Body className="text-center p-4 d-flex flex-column justify-content-between">
                            <FaList size={45} color="#5F7AA2" className="mb-3" />
                            <h5 className="fw-bold">View Categories</h5>
                            <p className="text-muted flex-grow-1">Organize your items into categories.</p>
                            <Button style={{ backgroundColor: "#5F7AA2", border: "none", borderRadius: "10px    " }}>
                                Go to Categories
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={4}>
                    <Card className="border-0 shadow-lg h-100" style={{ borderRadius: "15px" }}>
                        <Card.Body className="text-center p-4 d-flex flex-column justify-content-between">
                            <FaCogs size={45} color="#5F7AA2" className="mb-3" />
                            <h5 className="fw-bold">Settings</h5>
                            <p className="text-muted flex-grow-1">Customize your preferences and options.</p>
                            <Button style={{ backgroundColor: "#5F7AA2", border: "none", borderRadius: "10px" }}>
                                Go to Settings
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Stats Overview */}
            <Row className="g-4 mb-4">
                <Col md={3}>
                    <Card className="shadow-sm border-0 text-center p-3">
                        <FaUsers size={35} color="#5F7AA2" className="mb-2 " />
                        <h5>Total Users</h5>
                        <h3 className="fw-bold">1,245</h3>
                    </Card>
                </Col>
                <Col md={3}>
                    <Card className="shadow-sm border-0 text-center p-3">
                        <FaList size={35} color="#5F7AA2" className="mb-2" />
                        <h5>Categories</h5>
                        <h3 className="fw-bold">68</h3>
                    </Card>
                </Col>
                <Col md={3}>
                    <Card className="shadow-sm border-0 text-center p-3">
                        <FaChartLine size={35} color="#5F7AA2" className="mb-2" />
                        <h5>Sales</h5>
                        <h3 className="fw-bold">$12,450</h3>
                    </Card>
                </Col>
                <Col md={3}>
                    <Card className="shadow-sm border-0 text-center p-3">
                        <FaBell size={35} color="#5F7AA2" className="mb-2" />
                        <h5>Alerts</h5>
                        <h3 className="fw-bold">12</h3>
                    </Card>
                </Col>
            </Row>

            {/* Activities & Tasks */}
            <Row className="g-4">
                {/* Recent Activities */}
                <Col md={6}>
                    <Card className="shadow-lg border-0 h-100" style={{ borderRadius: "15px" }}>
                        <Card.Header className="bg-white fw-bold">Recent Activities</Card.Header>
                        <ListGroup variant="flush">
                            <ListGroup.Item>
                                👤 New user <b>{user?.name || "Guest"}</b> registered
                            </ListGroup.Item>
                            <ListGroup.Item>📦 New category <b>Finance</b> added</ListGroup.Item>
                            <ListGroup.Item>⚙ Settings updated by <b>Admin</b></ListGroup.Item>
                            <ListGroup.Item>📊 Monthly report generated</ListGroup.Item>
                        </ListGroup>
                    </Card>
                </Col>

                {/* Tasks */}
                <Col md={6}>
                    <Card className="shadow-lg border-0 h-100" style={{ borderRadius: "15px" }}>
                        <Card.Header className="bg-white fw-bold" style={{ fontSize: "1.1rem", color: "#5F7AA2" }}>
                            Tasks
                        </Card.Header>
                        <ListGroup variant="flush" className="p-3">
                            <div className="mb-4">
                                <small className="fw-bold text-muted d-block mb-1">User Verification</small>
                                <div className="progress" style={{ height: "10px", borderRadius: "10px" }}>
                                    <div
                                        className="progress-bar progress-bar-striped progress-bar-animated"
                                        role="progressbar"
                                        style={{ width: "80%", backgroundColor: "#5F7AA2" }}
                                    >
                                        80%
                                    </div>
                                </div>
                            </div>

                            <div className="mb-4">
                                <small className="fw-bold text-muted d-block mb-1">Database Backup</small>
                                <div className="progress" style={{ height: "10px", borderRadius: "10px" }}>
                                    <div
                                        className="progress-bar progress-bar-striped progress-bar-animated"
                                        role="progressbar"
                                        style={{ width: "50%", backgroundColor: "#5F7AA2" }}
                                    >
                                        50%
                                    </div>
                                </div>
                            </div>

                            <div>
                                <small className="fw-bold text-muted d-block mb-1">UI Update</small>
                                <div className="progress" style={{ height: "10px", borderRadius: "10px" }}>
                                    <div
                                        className="progress-bar progress-bar-striped progress-bar-animated"
                                        role="progressbar"
                                        style={{ width: "30%", backgroundColor: "#5F7AA2" }}
                                    >
                                        30%
                                    </div>
                                </div>
                            </div>
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default Home;
